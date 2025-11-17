export interface SenderConfig {
  apiKey: string;
  baseURL?: string;
  timeout?: number;
  retries?: number;
  debug?: boolean;
}

export interface Recipient {
  email: string;
  name?: string;
}

export interface Header {
  name: string;
  value: string;
}

export interface Email {
  from: Recipient;
  to: Recipient;
  reply_to?: Recipient;
  subject: string;
  text?: string;
  html?: string;
  attachments?: Attachment[];
  headers?: Header[];
  variables?: Record<string, any>;
}

export interface Attachment {
  filename: string;
  getType(): 'url' | 'base64';
}

export interface SendResponse {
  emailId: string;
  message: string;
  success: boolean;
}

export interface QueuedResponse {
  emailId: string;
  queueId: string;
  status: 'queued' | 'processing' | 'sent' | 'failed';
}

export interface MessageStatus {
  messageId: string;
  status: 'queued' | 'processing' | 'sent' | 'failed';
  createdAt: string;
  sentAt?: string;
}
