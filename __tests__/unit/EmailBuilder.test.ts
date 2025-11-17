import { EmailBuilder } from '../../src/EmailBuilder';
import { HttpClient } from '../../src/HttpClient';
import { ValidationException } from '../../src/exceptions/ValidationException';
import { UrlAttachment } from '../../src/attachments/UrlAttachment';
import { Base64Attachment } from '../../src/attachments/Base64Attachment';
import { Header } from '../../src/Header';

// Mock HttpClient
jest.mock('../../src/HttpClient');

describe('EmailBuilder', () => {
  let emailBuilder: EmailBuilder;
  let mockHttpClient: jest.Mocked<HttpClient>;

  beforeEach(() => {
    mockHttpClient = new HttpClient({ apiKey: 'test' }) as jest.Mocked<HttpClient>;
    emailBuilder = new EmailBuilder(mockHttpClient);
  });

  it('should build email with required fields', () => {
    const email = emailBuilder
      .from({email: 'sender@test.com'})
      .to({ email: 'recipient@test.com' })
      .subject('Test')
      .text('Body')
      .build();

    expect(email.from.email).toBe('sender@test.com');
    expect(email.to.email).toBe('recipient@test.com');
    expect(email.subject).toBe('Test');
    expect(email.text).toBe('Body');
  });

  it('should enforce single recipient validation', () => {
    expect(() => {
      emailBuilder
        .from({email: 'sender@test.com'})
        .subject('Test')
        .text('Body')
        .build();
    }).toThrow(ValidationException);
  });

  it('should require from email', () => {
    expect(() => {
      emailBuilder
        .to({ email: 'recipient@test.com' })
        .subject('Test')
        .text('Body')
        .build();
    }).toThrow(ValidationException);
  });

  it('should require subject', () => {
    expect(() => {
      emailBuilder
        .from({email: 'sender@test.com'})
        .to({ email: 'recipient@test.com' })
        .text('Body')
        .build();
    }).toThrow(ValidationException);
  });

  it('should require content (text or html)', () => {
    expect(() => {
      emailBuilder
        .from({email: 'sender@test.com'})
        .to({ email: 'recipient@test.com' })
        .subject('Test')
        .build();
    }).toThrow(ValidationException);
  });

  it('should handle mixed attachment types', () => {
    const email = emailBuilder
      .from({email: 'sender@test.com'})
      .to({ email: 'recipient@test.com' })
      .subject('Test')
      .text('Body')
      .attachments([
        new UrlAttachment('doc.pdf', 'https://example.com/doc.pdf'),
        new Base64Attachment('text.txt', 'dGVzdA==', 'text/plain')
      ])
      .build();

    expect(email.attachments).toHaveLength(2);
    expect(email.attachments![0]).toBeInstanceOf(UrlAttachment);
    expect(email.attachments![1]).toBeInstanceOf(Base64Attachment);
  });

  it('should handle custom headers with Header class', () => {
    const email = emailBuilder
      .from({email: 'sender@test.com'})
      .to({ email: 'recipient@test.com' })
      .subject('Test')
      .text('Body')
      .headers([
        new Header('X-Priority', 'high'),
        new Header('X-Custom', 'value')
      ])
      .build();

    expect(email.headers).toHaveLength(2);
    expect(email.headers![0]).toEqual({ name: 'X-Priority', value: 'high' });
    expect(email.headers![1]).toEqual({ name: 'X-Custom', value: 'value' });
  });

  it('should handle custom headers with plain objects', () => {
    const email = emailBuilder
      .from({email: 'sender@test.com'})
      .to({ email: 'recipient@test.com' })
      .subject('Test')
      .text('Body')
      .headers([
        { name: 'X-Priority', value: 'high' }
      ])
      .build();

    expect(email.headers).toHaveLength(1);
    expect(email.headers![0]).toEqual({ name: 'X-Priority', value: 'high' });
  });

  it('should add individual headers with addHeader', () => {
    const email = emailBuilder
      .from({email: 'sender@test.com'})
      .to({ email: 'recipient@test.com' })
      .subject('Test')
      .text('Body')
      .addHeader('X-Priority', 'high')
      .addHeader('X-Custom', 'value')
      .build();

    expect(email.headers).toHaveLength(2);
    expect(email.headers![0]).toEqual({ name: 'X-Priority', value: 'high' });
    expect(email.headers![1]).toEqual({ name: 'X-Custom', value: 'value' });
  });
});
