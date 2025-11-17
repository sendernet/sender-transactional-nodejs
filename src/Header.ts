import { Header as HeaderInterface } from './types';
import { headerSchema } from './validation/schemas';

export class Header implements HeaderInterface {
  constructor(
    public name: string,
    public value: string
  ) {
    this.validate();
  }

  private validate(): void {
    try {
      headerSchema.parse({ name: this.name, value: this.value });
    } catch (error: any) {
      throw new Error(error.issues?.[0]?.message || 'Header validation failed');
    }
  }

  toJSON(): HeaderInterface {
    return {
      name: this.name,
      value: this.value
    };
  }
}
