// Main client and builder classes
export { SenderClient } from './SenderClient';
export { EmailBuilder } from './EmailBuilder';
export { Header } from './Header';

// Attachments
export { UrlAttachment } from './attachments/UrlAttachment';
export { Base64Attachment } from './attachments/Base64Attachment';

// Exceptions
export { SenderException } from './exceptions/SenderException';
export { ValidationException } from './exceptions/ValidationException';
export { RateLimitException } from './exceptions/RateLimitException';
export { HttpException } from './exceptions/HttpException';


// Types and schemas
export type * from './types';
export * from './validation/schemas';

// Internal classes (for advanced usage)
export { HttpClient } from './HttpClient';
