import { HttpClient } from '../../src/HttpClient';
import { ValidationException } from '../../src/exceptions/ValidationException';
import { RateLimitException } from '../../src/exceptions/RateLimitException';

// Mock fetch globally
global.fetch = jest.fn();

describe('HttpClient', () => {
  let httpClient: HttpClient;
  const mockFetch = global.fetch as jest.MockedFunction<typeof fetch>;

  beforeEach(() => {
    httpClient = new HttpClient({ apiKey: 'test-key' });
    mockFetch.mockClear();
  });

  it('should handle validation errors', async () => {
    mockFetch.mockResolvedValue({
      ok: false,
      status: 422,
      json: () => Promise.resolve({ errors: { field: ['error message'] } }),
      headers: new Map()
    } as any);

    await expect(httpClient.post('/message/send', {})).rejects.toThrow(ValidationException);
  });


  it('should make successful requests', async () => {
    const mockResponse = { emailId: 'test-123' };
    mockFetch.mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockResponse)
    } as any);

    const result = await httpClient.post('/message/send', { test: 'data' });
    expect(result).toEqual(mockResponse);
  });
});
