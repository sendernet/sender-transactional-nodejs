import { EmailBuilder } from '../../src/EmailBuilder';
import { HttpClient } from '../../src/HttpClient';

// Mock HttpClient
jest.mock('../../src/HttpClient');

describe('EmailBuilder Variables', () => {
  let emailBuilder: EmailBuilder;
  let mockHttpClient: jest.Mocked<HttpClient>;

  beforeEach(() => {
    mockHttpClient = new HttpClient({ apiKey: 'test' }) as jest.Mocked<HttpClient>;
    emailBuilder = new EmailBuilder(mockHttpClient);
  });

  it('should set variables object', () => {
    const variables = {
      name: 'John Doe',
      company: 'Acme Corp',
      order_id: '12345'
    };

    const email = emailBuilder
      .from({email: 'sender@test.com'})
      .to({ email: 'recipient@test.com' })
      .subject('Hello {{name}}!')
      .text('Welcome to {{company}}, {{name}}!')
      .variables(variables)
      .build();

    expect(email.variables).toEqual(variables);
  });

  it('should add individual variables', () => {
    const email = emailBuilder
      .from({email: 'sender@test.com'})
      .to({ email: 'recipient@test.com' })
      .subject('Order #{{order_id}}')
      .text('Thank you {{name}}!')
      .addVariable('name', 'John Doe')
      .addVariable('order_id', '12345')
      .addVariable('total', 99.99)
      .build();

    expect(email.variables).toEqual({
      name: 'John Doe',
      order_id: '12345',
      total: 99.99
    });
  });

  it('should handle mixed variable types', () => {
    const email = emailBuilder
      .from({email: 'sender@test.com'})
      .to({ email: 'recipient@test.com' })
      .subject('Test')
      .text('Test content')
      .addVariable('string_var', 'text')
      .addVariable('number_var', 42)
      .addVariable('boolean_var', true)
      .addVariable('object_var', { nested: 'value' })
      .addVariable('array_var', [1, 2, 3])
      .build();

    expect(email.variables).toEqual({
      string_var: 'text',
      number_var: 42,
      boolean_var: true,
      object_var: { nested: 'value' },
      array_var: [1, 2, 3]
    });
  });

  it('should override variables when set multiple times', () => {
    const email = emailBuilder
      .from({email: 'sender@test.com'})
      .to({ email: 'recipient@test.com' })
      .subject('Test')
      .text('Test content')
      .variables({ name: 'John' })
      .variables({ name: 'Jane', age: 25 })
      .build();

    expect(email.variables).toEqual({
      name: 'Jane',
      age: 25
    });
  });

  it('should merge addVariable with existing variables', () => {
    const email = emailBuilder
      .from({email: 'sender@test.com'})
      .to({ email: 'recipient@test.com' })
      .subject('Test')
      .text('Test content')
      .variables({ name: 'John', age: 30 })
      .addVariable('city', 'New York')
      .addVariable('age', 31) // Override existing
      .build();

    expect(email.variables).toEqual({
      name: 'John',
      age: 31,
      city: 'New York'
    });
  });

  it('should work without variables', () => {
    const email = emailBuilder
      .from({email: 'sender@test.com'})
      .to({ email: 'recipient@test.com' })
      .subject('Test')
      .text('Test content')
      .build();

    expect(email.variables).toBeUndefined();
  });

  it('should send email with variables', async () => {
    mockHttpClient.post.mockResolvedValue({ emailId: 'test-123', message: 'sent' });

    const response = await emailBuilder
      .from({email: 'sender@test.com'})
      .to({ email: 'recipient@test.com' })
      .subject('Welcome {{name}}!')
      .text('Hello {{name}}, welcome to {{company}}!')
      .variables({
        name: 'John Doe',
        company: 'Acme Corp'
      })
      .send();

    expect(response.emailId).toBe('test-123');
    expect(mockHttpClient.post).toHaveBeenCalledWith('/message/send', expect.objectContaining({
      variables: {
        name: 'John Doe',
        company: 'Acme Corp'
      }
    }));
  });
});
