import { 
  emailSchema, 
  recipientSchema, 
  headerSchema, 
  emailContentSchema,
  urlSchema,
  base64Schema,
  filenameSchema 
} from '../../src/validation/schemas';

describe('Validation Schemas', () => {
  describe('emailSchema', () => {
    it('should validate correct email addresses', () => {
      expect(() => emailSchema.parse('test@example.com')).not.toThrow();
      expect(() => emailSchema.parse('user.name+tag@domain.co.uk')).not.toThrow();
    });

    it('should reject invalid email addresses', () => {
      expect(() => emailSchema.parse('invalid-email')).toThrow();
      expect(() => emailSchema.parse('')).toThrow();
      expect(() => emailSchema.parse('test@')).toThrow();
    });
  });

  describe('recipientSchema', () => {
    it('should validate recipient with email only', () => {
      const recipient = { email: 'test@example.com' };
      expect(() => recipientSchema.parse(recipient)).not.toThrow();
    });

    it('should validate recipient with email and name', () => {
      const recipient = { email: 'test@example.com', name: 'Test User' };
      expect(() => recipientSchema.parse(recipient)).not.toThrow();
    });

    it('should reject recipient without email', () => {
      const recipient = { name: 'Test User' };
      expect(() => recipientSchema.parse(recipient)).toThrow();
    });
  });

  describe('headerSchema', () => {
    it('should validate correct headers', () => {
      const header = { name: 'X-Custom-Header', value: 'custom-value' };
      expect(() => headerSchema.parse(header)).not.toThrow();
    });

    it('should reject headers with invalid names', () => {
      expect(() => headerSchema.parse({ name: '', value: 'test' })).toThrow();
      expect(() => headerSchema.parse({ name: 'invalid header', value: 'test' })).toThrow();
    });

    it('should reject headers with empty values', () => {
      expect(() => headerSchema.parse({ name: 'X-Test', value: '' })).toThrow();
    });
  });

  describe('emailContentSchema', () => {
    const validEmail = {
      from: { email: 'sender@example.com' },
      to: { email: 'recipient@example.com' },
      subject: 'Test Subject',
      text: 'Test content'
    };

    it('should validate complete email', () => {
      expect(() => emailContentSchema.parse(validEmail)).not.toThrow();
    });

    it('should require either text or html content', () => {
      const emailWithoutContent = {
        from: { email: 'sender@example.com' },
        to: { email: 'recipient@example.com' },
        subject: 'Test Subject'
      };
      expect(() => emailContentSchema.parse(emailWithoutContent)).toThrow();
    });

    it('should accept html instead of text', () => {
      const emailWithHtml = {
        from: { email: 'sender@example.com' },
        to: { email: 'recipient@example.com' },
        subject: 'Test Subject',
        html: '<h1>Test</h1>'
      };
      expect(() => emailContentSchema.parse(emailWithHtml)).not.toThrow();
    });
  });

  describe('urlSchema', () => {
    it('should validate HTTP and HTTPS URLs', () => {
      expect(() => urlSchema.parse('https://example.com/file.pdf')).not.toThrow();
      expect(() => urlSchema.parse('http://example.com/file.pdf')).not.toThrow();
    });

    it('should reject invalid URLs', () => {
      expect(() => urlSchema.parse('ftp://example.com/file.pdf')).toThrow();
      expect(() => urlSchema.parse('not-a-url')).toThrow();
      expect(() => urlSchema.parse('')).toThrow();
    });
  });

  describe('base64Schema', () => {
    it('should validate correct base64 strings', () => {
      expect(() => base64Schema.parse('dGVzdA==')).not.toThrow();
      expect(() => base64Schema.parse('SGVsbG8gV29ybGQ=')).not.toThrow();
    });

    it('should reject invalid base64 strings', () => {
      expect(() => base64Schema.parse('invalid-base64!@#')).toThrow();
      expect(() => base64Schema.parse('dGVzdA=')).toThrow(); // Wrong padding
    });
  });

  describe('filenameSchema', () => {
    it('should validate correct filenames', () => {
      expect(() => filenameSchema.parse('document.pdf')).not.toThrow();
      expect(() => filenameSchema.parse('file_name-123.txt')).not.toThrow();
    });

    it('should reject invalid filenames', () => {
      expect(() => filenameSchema.parse('')).toThrow();
      expect(() => filenameSchema.parse('file<name>.txt')).toThrow();
      expect(() => filenameSchema.parse('file/name.txt')).toThrow();
    });
  });
});
