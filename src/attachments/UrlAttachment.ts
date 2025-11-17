import { Attachment } from '../types';
import { filenameSchema, urlSchema } from '../validation/schemas';

export class UrlAttachment implements Attachment {
  constructor(
    public filename: string,
    public url: string
  ) {
    this.validate();
  }

  getType(): 'url' {
    return 'url';
  }

  private validate(): void {
    try {
      filenameSchema.parse(this.filename);
      urlSchema.parse(this.url);
    } catch (error: any) {
      throw new Error(error.issues?.[0]?.message || 'Validation failed');
    }
  }
}
