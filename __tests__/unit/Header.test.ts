import { Header } from '../../src/Header';

describe('Header', () => {
  it('should create valid header', () => {
    const header = new Header('X-Custom-Header', 'custom-value');
    expect(header.name).toBe('X-Custom-Header');
    expect(header.value).toBe('custom-value');
  });

  it('should validate header name', () => {
    expect(() => new Header('', 'value')).toThrow('Header name cannot be empty');
    expect(() => new Header('invalid header', 'value')).toThrow('Header name contains invalid characters');
  });

  it('should validate header value', () => {
    expect(() => new Header('X-Test', '')).toThrow('Header value cannot be empty');
  });

  it('should serialize to JSON', () => {
    const header = new Header('X-Custom', 'test-value');
    expect(header.toJSON()).toEqual({
      name: 'X-Custom',
      value: 'test-value'
    });
  });

  it('should allow common header names', () => {
    expect(() => new Header('Content-Type', 'application/json')).not.toThrow();
    expect(() => new Header('X-Priority', 'high')).not.toThrow();
    expect(() => new Header('Custom_Header', 'value')).not.toThrow();
  });
});
