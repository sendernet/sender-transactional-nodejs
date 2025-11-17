import { SenderConfig } from './types';
import { ValidationException } from './exceptions/ValidationException';
import { RateLimitException } from './exceptions/RateLimitException';
import { HttpException } from './exceptions/HttpException';


export class HttpClient {
  private baseURL: string;
  private apiKey: string;
  private timeout: number;
  private retries: number;
  private debug: boolean;

  constructor(config: SenderConfig) {
    this.baseURL = config.baseURL || 'https://api.sender.net/v2';
    this.apiKey = config.apiKey;
    this.timeout = config.timeout || 30000;
    this.retries = config.retries || 3;
    this.debug = config.debug || false;
  }

  async post<T>(endpoint: string, data: any): Promise<T> {
    return this.postWithRetry<T>(endpoint, data, 0);
  }

  async get<T>(endpoint: string): Promise<T> {
    return this.getWithRetry<T>(endpoint, 0);
  }

  private async postWithRetry<T>(endpoint: string, data: unknown, attempt: number): Promise<T> {
    try {
      if (this.debug) {
        console.log(`[DEBUG] POST ${this.baseURL}${endpoint}`);
        console.log(`[DEBUG] Request payload:`, JSON.stringify(data, null, 2));
      }

      const response = await fetch(`${this.baseURL}${endpoint}`, {
        method: 'POST',
        headers: this.createHeaders(),
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(this.timeout)
      });

      const result = await this.handleResponse<T>(response);
      
      if (this.debug) {
        console.log(`[DEBUG] Response:`, JSON.stringify(result, null, 2));
      }
      
      return result;
    } catch (error) {
      if (error instanceof RateLimitException && attempt < this.retries) {
        const retryAfter = error.getRetryAfter() || this.calculateBackoffDelay(attempt);
        await this.delay(retryAfter * 1000);
        return this.postWithRetry<T>(endpoint, data, attempt + 1);
      }
      
      if (this.isRetryableError(error) && attempt < this.retries) {
        const delay = this.calculateBackoffDelay(attempt);
        await this.delay(delay);
        return this.postWithRetry<T>(endpoint, data, attempt + 1);
      }

      throw error;
    }
  }

  private async getWithRetry<T>(endpoint: string, attempt: number): Promise<T> {
    try {
      if (this.debug) {
        console.log(`[DEBUG] GET ${this.baseURL}${endpoint}`);
      }

      const response = await fetch(`${this.baseURL}${endpoint}`, {
        method: 'GET',
        headers: this.createHeaders(),
        signal: AbortSignal.timeout(this.timeout)
      });

      const result = await this.handleResponse<T>(response);
      
      if (this.debug) {
        console.log(`[DEBUG] Response:`, JSON.stringify(result, null, 2));
      }
      
      return result;
    } catch (error: any) {
      if (error instanceof RateLimitException && attempt < this.retries) {
        const retryAfter = error.getRetryAfter() || this.calculateBackoffDelay(attempt);
        await this.delay(retryAfter * 1000);
        return this.getWithRetry<T>(endpoint, attempt + 1);
      }
      
      if (this.isRetryableError(error) && attempt < this.retries) {
        const delay = this.calculateBackoffDelay(attempt);
        await this.delay(delay);
        return this.getWithRetry<T>(endpoint, attempt + 1);
      }

      throw error;
    }
  }

  private async handleResponse<T>(response: Response): Promise<T> {
    if (response.ok) {
      return response.json() as Promise<T>;
    }

    // Throw error instead of return to trigger catch block in retry logic
    throw await this.createHttpError(response);
  }

  private async createHttpError(response: Response): Promise<Error> {
    const body: any = await response.json().catch(() => ({}));

    if (response.status === 422) {
      return new ValidationException(body.errors || {}, response.status);
    }

    if (response.status === 429) {
      const retryAfter = response.headers.get('Retry-After');
      return new RateLimitException(
        body.message || 'Rate limit exceeded',
        retryAfter ? parseInt(retryAfter) : undefined,
        response.status
      );
    }

    return new HttpException(
      body.message || `HTTP ${response.status} error`,
      response.status,
      body
    );
  }

  private createHeaders(): Record<string, string> {
    return {
      'Authorization': `Bearer ${this.apiKey}`,
      'Content-Type': 'application/json',
      'User-Agent': 'sender-transactional-nodejs/1.0.0'
    };
  }

  private calculateBackoffDelay(attempt: number): number {
    // Exponential backoff: 1s, 2s, 4s, 8s...
    return Math.min(1000 * Math.pow(2, attempt), 30000);
  }

  private async delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  private isRetryableError(error: any): boolean {
    // Retry on network errors, timeouts, and 5xx server errors
    return (
      error instanceof HttpException && 
      error.statusCode && 
      error.statusCode >= 500
    ) || 
    error.name === 'AbortError' ||
    error.name === 'TimeoutError' ||
    error.code === 'ECONNRESET' ||
    error.code === 'ENOTFOUND';
  }
}
