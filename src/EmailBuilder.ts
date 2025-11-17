import { Email, Recipient, Header as HeaderInterface, SendResponse } from './types';

type Sender = Recipient;
import { HttpClient } from './HttpClient';
import { ValidationException } from './exceptions/ValidationException';
import { UrlAttachment } from './attachments/UrlAttachment';
import { Base64Attachment } from './attachments/Base64Attachment';
import { Header } from './Header';
import { emailContentSchema } from './validation/schemas';
import { ZodError } from 'zod';

export class EmailBuilder {
  private email: Partial<Email> = {};

  constructor(private httpClient: HttpClient) {}

  from(recipient: Sender): this {
    this.email.from = recipient;
    return this;
  }

  to(recipient: Recipient): this {
    this.email.to = recipient;
    return this;
  }

  replyTo(recipient: Recipient): this {
    this.email.reply_to = recipient;
    return this;
  }

  subject(subject: string): this {
    this.email.subject = subject;
    return this;
  }

  text(content: string): this {
    this.email.text = content;
    return this;
  }

  html(content: string): this {
    this.email.html = content;
    return this;
  }

  attachments(attachments: (UrlAttachment | Base64Attachment)[]): this {
    this.email.attachments = attachments;
    return this;
  }

  headers(headers: (Header | HeaderInterface)[]): this {
    this.email.headers = headers.map(h => 
      h instanceof Header ? h.toJSON() : h
    );
    return this;
  }

  addHeader(name: string, value: string): this {
    const header = new Header(name, value);
    if (!this.email.headers) {
      this.email.headers = [];
    }
    this.email.headers.push(header.toJSON());
    return this;
  }

  variables(variables: Record<string, any>): this {
    this.email.variables = variables;
    return this;
  }

  addVariable(name: string, value: any): this {
    if (!this.email.variables) {
      this.email.variables = {};
    }
    this.email.variables[name] = value;
    return this;
  }

  build(): Email {
    this.validate();
    return this.email as Email;
  }

  async send(): Promise<SendResponse> {
    const email = this.build();
    const payload = this.transformForAPI(email);
    return this.httpClient.post<SendResponse>('/message/send', payload);
  }


  private transformForAPI(email: Email): any {
    const payload: any = { ...email };
    
    // Transform attachments array to map format expected by API
    if (email.attachments && email.attachments.length > 0) {
      const attachmentsMap: Record<string, string> = {};
      
      for (const attachment of email.attachments) {
        if (attachment.getType() === 'url') {
          const urlAttachment = attachment as any;
          attachmentsMap[attachment.filename] = urlAttachment.url;
        } else if (attachment.getType() === 'base64') {
          const base64Attachment = attachment as any;
          attachmentsMap[attachment.filename] = `base64://${base64Attachment.content}`;
        }
      }
      
      payload.attachments = attachmentsMap;
    }
    
    // Transform headers array to map format expected by API
    if (email.headers && email.headers.length > 0) {
      const headersMap: Record<string, string> = {};
      
      for (const header of email.headers) {
        headersMap[header.name] = header.value;
      }
      
      payload.headers = headersMap;
    }
    
    return payload;
  }

  private validate(): void {
    try {
      emailContentSchema.parse(this.email);
    } catch (error) {
      if (error instanceof ZodError) {
        const errors: Record<string, string[]> = {};
        
        for (const issue of error.issues) {
          const path = issue.path.join('.');
          if (!errors[path]) {
            errors[path] = [];
          }
          errors[path].push(issue.message);
        }
        
        throw new ValidationException(errors);
      }
      throw error;
    }
  }
}
