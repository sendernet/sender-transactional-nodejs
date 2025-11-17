import { Attachment } from '../types';
import { filenameSchema, base64Schema } from '../validation/schemas';

export class Base64Attachment implements Attachment {
  public readonly mimeType?: string;

  constructor(
    public filename: string,
    public content: string,
    mimeType?: string
  ) {
    this.validate();
    this.mimeType = mimeType;
  }

  getType(): 'base64' {
    return 'base64';
  }

  private validate(): void {
    try {
      filenameSchema.parse(this.filename);
      base64Schema.parse(this.content);
    } catch (error: any) {
      throw new Error(error.issues?.[0]?.message || 'Validation failed');
    }
  }
}
