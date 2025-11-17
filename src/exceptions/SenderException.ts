export abstract class SenderException extends Error {
  abstract readonly code: string;
  readonly statusCode?: number;

  constructor(message: string, statusCode?: number) {
    super(message);
    this.name = this.constructor.name;
    this.statusCode = statusCode;
  }
}
