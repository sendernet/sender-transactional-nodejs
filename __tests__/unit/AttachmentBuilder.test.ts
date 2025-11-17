import { UrlAttachment } from '../../src/attachments/UrlAttachment';
import { Base64Attachment } from '../../src/attachments/Base64Attachment';

describe('UrlAttachment', () => {
  it('should validate URL format', () => {
    expect(() => new UrlAttachment('file.pdf', 'invalid-url'))
      .toThrow('Invalid URL format');
  });

  it('should require filename', () => {
    expect(() => new UrlAttachment('', 'https://example.com/file.pdf'))
      .toThrow('Filename cannot be empty');
  });

  it('should create valid URL attachment', () => {
    const attachment = new UrlAttachment('file.pdf', 'https://example.com/file.pdf');
    expect(attachment.filename).toBe('file.pdf');
    expect(attachment.url).toBe('https://example.com/file.pdf');
    expect(attachment.getType()).toBe('url');
  });
});

describe('Base64Attachment', () => {
  it('should validate base64 content', () => {
    expect(() => new Base64Attachment('test.txt', 'invalid-base64!@#'))
      .toThrow('Invalid base64 format');
  });

  it('should require filename', () => {
    expect(() => new Base64Attachment('', 'dGVzdA=='))
      .toThrow('Filename cannot be empty');
  });

  it('should create valid base64 attachment', () => {
    const attachment = new Base64Attachment('test.txt', 'dGVzdA==', 'text/plain');
    expect(attachment.filename).toBe('test.txt');
    expect(attachment.content).toBe('dGVzdA==');
    expect(attachment.mimeType).toBe('text/plain');
    expect(attachment.getType()).toBe('base64');
  });

  it('should handle optional MIME type', () => {
    const attachment = new Base64Attachment('document.pdf', 'dGVzdA==');
    expect(attachment.mimeType).toBeUndefined();
  });

  it('should accept explicit MIME type', () => {
    const attachment = new Base64Attachment('document.pdf', 'dGVzdA==', 'application/pdf');
    expect(attachment.mimeType).toBe('application/pdf');
  });
});
