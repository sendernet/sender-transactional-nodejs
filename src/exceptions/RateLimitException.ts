import { SenderException } from './SenderException';

export class RateLimitException extends SenderException {
  readonly code = 'RATE_LIMIT_ERROR';
  
  constructor(
    message = 'Rate limit exceeded',
    public retryAfter?: number,
    statusCode = 429
  ) {
    super(message, statusCode);
  }

  getRetryAfter(): number | undefined {
    return this.retryAfter;
  }
}
