import { SenderException } from './SenderException';

export class HttpException extends SenderException {
  readonly code = 'HTTP_ERROR';
  
  constructor(
    message: string,
    statusCode: number,
    public response?: any
  ) {
    super(message, statusCode);
  }

  getResponse(): any {
    return this.response;
  }
}
