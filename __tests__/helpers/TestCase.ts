import { ValidationException } from '../../src/exceptions/ValidationException';

export class TestCase {
  protected expectValidationError(fn: () => void, field: string): void {
    try {
      fn();
      fail('Expected ValidationException');
    } catch (error) {
      expect(error).toBeInstanceOf(ValidationException);
      expect((error as ValidationException).getErrors()[field]).toBeDefined();
    }
  }
}
