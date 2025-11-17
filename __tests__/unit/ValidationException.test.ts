import { ValidationException } from '../../src/exceptions/ValidationException';

describe('ValidationException', () => {
  it('should format error messages correctly', () => {
    const errors = { 
      email: ['Invalid format'], 
      subject: ['Required'] 
    };
    const exception = new ValidationException(errors, 422);
    
    expect(exception.getFirstError()).toBe('email: Invalid format');
    expect(exception.getErrorMessages()).toEqual([
      'email: Invalid format',
      'subject: Required'
    ]);
  });

  it('should handle empty errors', () => {
    const exception = new ValidationException({}, 422);
    expect(exception.getFirstError()).toBeNull();
    expect(exception.getErrorMessages()).toEqual([]);
  });

  it('should handle scalar error values', () => {
    const errors = { field: 'Single error' };
    const exception = new ValidationException(errors, 422);
    
    expect(exception.getFirstError()).toBe('field: Single error');
    expect(exception.getErrorMessages()).toEqual(['field: Single error']);
  });

  it('should return errors object', () => {
    const errors = { email: ['Invalid'] };
    const exception = new ValidationException(errors);
    
    expect(exception.getErrors()).toEqual(errors);
  });
});
