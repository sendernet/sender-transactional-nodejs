import { SenderConfig } from './types';
import { HttpClient } from './HttpClient';
import { EmailBuilder } from './EmailBuilder';

// Node.js environment declarations
declare const process: {
  env: Record<string, string | undefined>;
};

export class SenderClient {
  private httpClient: HttpClient;
  private config: SenderConfig;

  constructor(config: Partial<SenderConfig> = {}) {
    const apiKey = config.apiKey || process.env.SENDER_API_KEY;
    
    if (!apiKey) {
      throw new Error('API key is required');
    }

    this.config = {
      apiKey,
      baseURL: config.baseURL || 'https://api.sender.net/v2',
      timeout: config.timeout || 30000,
      retries: config.retries || 3,
      debug: config.debug || false
    };

    this.httpClient = new HttpClient(this.config);
  }

  getApiKey(): string {
    return this.config.apiKey;
  }

  getBaseURL(): string {
    return this.config.baseURL!;
  }

  email(): EmailBuilder {
    return new EmailBuilder(this.httpClient);
  }

  async getMessageStatus(emailId: string) {
    return this.httpClient.get(`/messages/${emailId}/status`);
  }
}
