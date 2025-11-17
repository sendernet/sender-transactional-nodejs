import { SenderClient } from '../../src/SenderClient';

describe('SenderClient', () => {
  beforeEach(() => {
    delete process.env.SENDER_API_KEY;
  });

  it('should fail without API key', () => {
    expect(() => new SenderClient({})).toThrow('API key is required');
  });

  it('should initialize with API key from environment', () => {
    process.env.SENDER_API_KEY = 'test-key';
    const client = new SenderClient();
    expect(client.getApiKey()).toBe('test-key');
  });

  it('should override environment API key when provided', () => {
    process.env.SENDER_API_KEY = 'env-key';
    const client = new SenderClient({ apiKey: 'override-key' });
    expect(client.getApiKey()).toBe('override-key');
  });

  it('should use default baseURL when not provided', () => {
    const client = new SenderClient({ apiKey: 'test-key' });
    expect(client.getBaseURL()).toBe('https://api.sender.net/v2');
  });

  it('should use custom baseURL when provided', () => {
    const client = new SenderClient({ 
      apiKey: 'test-key',
      baseURL: 'https://custom.api.com/v1'
    });
    expect(client.getBaseURL()).toBe('https://custom.api.com/v1');
  });

  it('should have email method', () => {
    const client = new SenderClient({ apiKey: 'test-key' });
    expect(typeof client.email).toBe('function');
  });
});
