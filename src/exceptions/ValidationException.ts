import { SenderException } from './SenderException';

export class ValidationException extends SenderException {
  readonly code = 'VALIDATION_ERROR';
  
  constructor(
    public errors: Record<string, string | string[]>,
    statusCode = 422
  ) {
    super('Validation failed', statusCode);
  }

  getFirstError(): string | null {
    const messages = this.getErrorMessages();
    return messages[0] || null;
  }

  getErrorMessages(): string[] {
    const messages: string[] = [];

    for (const [field, entries] of Object.entries(this.errors)) {
      if (Array.isArray(entries)) {
        for (const entry of entries) {
          if (typeof entry === 'string' && entry !== '') {
            messages.push(this.formatErrorMessage(field, entry));
          }
        }
      } else if (typeof entries === 'string' && entries !== '') {
        messages.push(this.formatErrorMessage(field, entries));
      }
    }

    return messages;
  }

  getErrors(): Record<string, string | string[]> {
    return this.errors;
  }

  private formatErrorMessage(field: string, message: string): string {
    return `${field}: ${message}`;
  }
}
