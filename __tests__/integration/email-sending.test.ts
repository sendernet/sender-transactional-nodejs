import { SenderClient } from '../../src/SenderClient';

// Mock fetch globally
global.fetch = jest.fn();

describe('Email Sending Integration', () => {
  let client: SenderClient;
  const mockFetch = global.fetch as jest.MockedFunction<typeof fetch>;

  beforeEach(() => {
    client = new SenderClient({ apiKey: 'test-key' });
    mockFetch.mockClear();
  });

  it('should send email successfully', async () => {
    mockFetch.mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ emailId: 'msg_123', message: 'sent' })
    } as any);

    const response = await client.email()
      .from({email: 'sender@test.com'})
      .to({ email: 'recipient@test.com' })
      .subject('Test Email')
      .text('Test content')
      .send();

    expect(response.emailId).toBe('msg_123');
    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining('/message/send'),
      expect.objectContaining({
        method: 'POST',
        headers: expect.objectContaining({
          'Authorization': 'Bearer test-key',
          'Content-Type': 'application/json'
        })
      })
    );
  });

 
});
