import { EmailBuilder } from '../../src/EmailBuilder';
import { HttpClient } from '../../src/HttpClient';

// Mock HttpClient
jest.mock('../../src/HttpClient');

describe('EmailBuilder Reply-To', () => {
  let emailBuilder: EmailBuilder;
  let mockHttpClient: jest.Mocked<HttpClient>;

  beforeEach(() => {
    mockHttpClient = new HttpClient({ apiKey: 'test' }) as jest.Mocked<HttpClient>;
    emailBuilder = new EmailBuilder(mockHttpClient);
  });

  it('should set reply-to with email only', () => {
    const email = emailBuilder
      .from({email: 'sender@test.com'})
      .to({ email: 'recipient@test.com' })
      .subject('Test')
      .text('Test content')
      .replyTo({email: 'reply@test.com'})
      .build();

    expect(email.reply_to).toEqual({
      email: 'reply@test.com',
      name: undefined
    });
  });

  it('should set reply-to with email and name', () => {
    const email = emailBuilder
      .from({email: 'sender@test.com'})
      .to({ email: 'recipient@test.com' })
      .subject('Test')
      .text('Test content')
      .replyTo({email: 'reply@test.com', name: 'Reply Contact'})
      .build();

    expect(email.reply_to).toEqual({
      email: 'reply@test.com',
      name: 'Reply Contact'
    });
  });

  it('should work without reply-to', () => {
    const email = emailBuilder
      .from({email: 'sender@test.com'})
      .to({ email: 'recipient@test.com' })
      .subject('Test')
      .text('Test content')
      .build();

    expect(email.reply_to).toBeUndefined();
  });

  it('should send email with reply-to', async () => {
    mockHttpClient.post.mockResolvedValue({ emailId: 'test-123', message: 'sent' });

    const response = await emailBuilder
      .from({email: 'sender@test.com', name: 'Sender Name'})
      .to({ email: 'recipient@test.com', name: 'Recipient Name' })
      .replyTo({email: 'reply@test.com', name: 'Reply Contact'})
      .subject('Test Subject')
      .text('Test content')
      .send();

    expect(response.emailId).toBe('test-123');
    expect(mockHttpClient.post).toHaveBeenCalledWith('/message/send', expect.objectContaining({
      from: { email: 'sender@test.com', name: 'Sender Name' },
      to: { email: 'recipient@test.com', name: 'Recipient Name' },
      reply_to: { email: 'reply@test.com', name: 'Reply Contact' },
      subject: 'Test Subject',
      text: 'Test content'
    }));
  });

  it('should validate reply-to email format', () => {
    expect(() => {
      emailBuilder
        .from({email: 'sender@test.com'})
        .to({ email: 'recipient@test.com' })
        .subject('Test')
        .text('Test content')
        .replyTo({email: 'invalid-email'})
        .build();
    }).toThrow();
  });

  it('should allow empty reply-to name', () => {
    const email = emailBuilder
      .from({email: 'sender@test.com'})
      .to({ email: 'recipient@test.com' })
      .subject('Test')
      .text('Test content')
      .replyTo({email: 'reply@test.com', name: ''})
      .build();

    expect(email.reply_to).toEqual({
      email: 'reply@test.com',
      name: ''
    });
  });
});
