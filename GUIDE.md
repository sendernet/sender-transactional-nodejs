# Sender Transactional Node.js - Complete Guide

This guide provides comprehensive documentation for the Sender Transactional Node.js library, covering all features, configuration options, and usage patterns.

## Table of Contents

- [Installation & Setup](#installation--setup)
- [Basic Usage](#basic-usage)
- [Email Building](#email-building)
- [Recipients](#recipients)
- [Content Types](#content-types)
- [Attachments](#attachments)
- [Custom Headers](#custom-headers)
- [Template Variables](#template-variables)
- [Async/Queued Sending](#asyncqueued-sending)
- [Error Handling](#error-handling)
- [Configuration](#configuration)
- [Validation](#validation)
- [Testing](#testing)
- [API Reference](#api-reference)

## Installation & Setup

### Requirements

- Node.js 18+ (for native fetch support)
- TypeScript 4.5+ (for development)

### Installation

```bash
npm install @sendernet/sender-transactional-nodejs
```

### Environment Setup

Set your API key as an environment variable:

```bash
export SENDER_API_KEY="your-api-key-here"
```

Or pass it directly in the configuration:

```typescript
import { SenderClient } from '@sendernet/sender-transactional-nodejs';

const client = new SenderClient({
  apiKey: 'your-api-key-here'
});
```

## Basic Usage

### Simple Email

```typescript
import { SenderClient } from '@sendernet/sender-transactional-nodejs';

const client = new SenderClient({
  apiKey: process.env.SENDER_API_KEY
});

const response = await client.email()
  .from('sender@sender.net', 'Your App')
  .to({ email: 'user@sender.net', name: 'John Doe' })
  .subject('Welcome to our service!')
  .text('Thank you for signing up!')
  .send();

console.log('Email sent successfully:', response.emailId);
```

### With HTML Content

```typescript
const response = await client.email()
  .from('noreply@sender.net')
  .to({ email: 'customer@sender.net' })
  .subject('Order Confirmation')
  .text('Your order has been confirmed.')
  .html(`
    <h1>Order Confirmation</h1>
    <p>Thank you for your order!</p>
    <p>Order ID: <strong>#12345</strong></p>
  `)
  .send();
```

## Email Building

The library uses a fluent builder pattern for constructing emails:

### Required Fields

```typescript
client.email()
  .from('sender@sender.net')           // Required: sender email
  .to({ email: 'user@sender.net' })    // Required: recipient
  .subject('Subject line')              // Required: email subject
  .text('Email content')                // Required: text or html content
  .send();
```

### Optional Fields

```typescript
client.email()
  .from('sender@sender.net', 'Sender Name')  // Optional sender name
  .to({ 
    email: 'user@sender.net', 
    name: 'User Name'                         // Optional recipient name
  })
  .subject('Subject')
  .text('Text content')
  .html('<h1>HTML content</h1>')              // Optional HTML content
  .attachments([...])                         // Optional attachments
  .headers([...])                             // Optional custom headers
  .send();
```

## Recipients

### Recipient Object
:

```typescript
.to({ email: 'user@sender.net', name: 'John Doe' })

```

### Recipient Object

```typescript
interface Recipient {
  email: string;    // Required: valid email address
  name?: string;    // Optional: display name
}
```

## Content Types

### Text Content

```typescript
.text('Plain text email content')
```

### HTML Content

```typescript
.html(`
  <html>
    <body>
      <h1>Welcome!</h1>
      <p>Thank you for joining us.</p>
    </body>
  </html>
`)
```

### Both Text and HTML

```typescript
.text('Plain text version for email clients that don\'t support HTML')
.html('<h1>Rich HTML version</h1><p>With formatting and styling.</p>')
```

**Note**: At least one content type (text or HTML) is required.

## Attachments

The library supports two types of attachments:

### URL Attachments

Files hosted on accessible URLs that the API will fetch:

```typescript
import { UrlAttachment } from '@sendernet/sender-transactional-nodejs';

const urlAttachment = new UrlAttachment(
  'invoice.pdf',                           // filename
  'https://sender.net/files/invoice.pdf'  // URL
);

await client.email()
  .from('billing@sender.net')
  .to({ email: 'customer@sender.net' })
  .subject('Invoice #12345')
  .text('Please find your invoice attached.')
  .attachments([urlAttachment])
  .send();
```

### Base64 Attachments

Files encoded as base64 strings:

```typescript
import { Base64Attachment } from '@sendernet/sender-transactional-nodejs';

const fileContent = Buffer.from('Hello, World!').toString('base64');
const base64Attachment = new Base64Attachment(
  'greeting.txt',     // filename
  fileContent,        // base64 content
  'text/plain'        // optional: MIME type (auto-detected if not provided)
);

await client.email()
  .from('sender@sender.net')
  .to({ email: 'recipient@sender.net' })
  .subject('File Attachment')
  .text('Please find the file attached.')
  .attachments([base64Attachment])
  .send();
```

### MIME Type Detection

Base64 attachments automatically detect MIME types:

```typescript
// Auto-detection from filename extension
const pdfAttachment = new Base64Attachment('document.pdf', base64Content);
console.log(pdfAttachment.mimeType); // 'application/pdf'

```

### Mixed Attachments

```typescript
import { UrlAttachment, Base64Attachment } from '@sendernet/sender-transactional-nodejs';

const attachments = [
  new UrlAttachment('report.pdf', 'https://sender.net/report.pdf'),
  new Base64Attachment('data.csv', csvBase64Content, 'text/csv')
];

await client.email()
  .attachments(attachments)
  .send();
```

## Custom Headers

### Adding Headers

```typescript
import { Header } from '@sendernet/sender-transactional-nodejs';

// Method 1: Using Header class
const headers = [
  new Header('X-Priority', 'high'),
  new Header('X-Category', 'notification')
];

await client.email()
  .headers(headers)
  .send();

// Method 2: Using addHeader method
await client.email()
  .addHeader('X-Priority', 'high')
  .addHeader('X-Category', 'notification')
  .send();

// Method 3: Plain objects
await client.email()
  .headers([
    { name: 'X-Priority', value: 'high' },
    { name: 'X-Category', value: 'notification' }
  ])
  .send();
```

### Header Validation

Headers are validated for security and compliance:

```typescript
// ✅ Valid headers
new Header('X-Custom-Header', 'value');
new Header('Content-Type', 'text/html');
new Header('X-Priority', 'high');

// ❌ Invalid headers (will throw validation errors)
new Header('', 'value');              // Empty name
new Header('Invalid Header', 'value'); // Spaces in name
new Header('X-Test', '');             // Empty value
```

## Template Variables

Template variables allow you to personalize emails with dynamic content. Variables are processed server-side by the Sender.net API.

### Setting Variables

```typescript
import { SenderClient } from '@sendernet/sender-transactional-nodejs';

const client = new SenderClient({
  apiKey: process.env.SENDER_API_KEY!
});

// Method 1: Set all variables at once
await client.email()
  .from('welcome@sender.net')
  .to({ email: 'user@sender.net' })
  .subject('Welcome {{name}}!')
  .text('Hello {{name}}, welcome to {{company}}!')
  .variables({
    name: 'John Doe',
    company: 'Acme Corp',
    account_type: 'Premium'
  })
  .send();

// Method 2: Add variables individually
await client.email()
  .from('orders@sender.net')
  .to({ email: 'customer@sender.net' })
  .subject('Order #{{order_id}} Confirmed')
  .html('<h1>Thank you {{customer_name}}!</h1><p>Total: {{total}}</p>')
  .addVariable('customer_name', 'Jane Smith')
  .addVariable('order_id', 'ORD-12345')
  .addVariable('total', '$99.99')
  .send();
```

### Variable Syntax

Use `{{variable_name}}` syntax in your email content:

```typescript
await client.email()
  .subject('{{event_name}} - {{event_date}}')
  .html(`
    <h1>{{event_name}}</h1>
    <p>Date: {{event_date}}</p>
    <p>Location: {{venue}}</p>
    <p>Dear {{attendee_name}}, your ticket #{{ticket_id}} is confirmed!</p>
  `)
  .variables({
    event_name: 'Tech Conference 2024',
    event_date: 'December 15, 2024',
    venue: 'Convention Center',
    attendee_name: 'Alex Johnson',
    ticket_id: 'TKT-789'
  })
  .send();
```

### Supported Variable Types

```typescript
await client.email()
  .variables({
    string_var: 'Hello World',           // String
    number_var: 42,                      // Number
    boolean_var: true,                   // Boolean
    date_var: new Date().toISOString(),  // Date (as string)
    object_var: { nested: 'value' },     // Object (JSON)
    array_var: ['item1', 'item2']        // Array
  })
  .send();
```

### Common Use Cases

**Welcome Emails:**
```typescript
.variables({
  user_name: 'John',
  company: 'Acme Corp',
  login_url: 'https://app.sender.net/login'
})
```

**Order Confirmations:**
```typescript
.variables({
  order_id: 'ORD-12345',
  total_amount: '$127.99',
  shipping_date: '2024-12-20',
  tracking_number: 'TRK789'
})
```

**Newsletters:**
```typescript
.variables({
  subscriber_name: 'Tech Enthusiast',
  unsubscribe_url: 'https://sender.net/unsubscribe?id=123',
  edition_date: 'November 2024'
})
```


## Error Handling

The library provides detailed error information through custom exception classes:

### Exception Types

```typescript
import { 
  ValidationException, 
  RateLimitException, 
  HttpException 
} from '@sendernet/sender-transactional-nodejs';
```

### Validation Errors (422)

```typescript
try {
  await client.email()
    .from('invalid-email')  // Invalid email format
    .send();
} catch (error) {
  if (error instanceof ValidationException) {
    console.log('First error:', error.getFirstError());
    console.log('All errors:', error.getErrorMessages());
    console.log('Error details:', error.getErrors());
  }
}
```

### Rate Limiting (429)

```typescript
try {
  await client.email().send();
} catch (error) {
  if (error instanceof RateLimitException) {
    const retryAfter = error.getRetryAfter();
    console.log(`Rate limited. Retry after ${retryAfter} seconds.`);
    
    // Wait and retry
    await new Promise(resolve => setTimeout(resolve, retryAfter * 1000));
    // ... retry logic
  }
}
```

### HTTP Errors (5xx, network issues)

```typescript
try {
  await client.email().send();
} catch (error) {
  if (error instanceof HttpException) {
    console.log('HTTP Error:', error.statusCode, error.message);
    console.log('Response body:', error.body);
  }
}
```

### Complete Error Handling

```typescript
import { 
  ValidationException, 
  RateLimitException, 
  HttpException 
} from '@sendernet/sender-transactional-nodejs';

async function sendEmailWithErrorHandling() {
  try {
    const response = await client.email()
      .from('sender@sender.net')
      .to({ email: 'recipient@sender.net' })
      .subject('Test Email')
      .text('Test content')
      .send();
    
    console.log('Email sent:', response.emailId);
    return response;
    
  } catch (error) {
    if (error instanceof ValidationException) {
      console.error('Validation Error:', error.getErrorMessages());
      // Handle validation errors (fix data and retry)
      
    } else if (error instanceof RateLimitException) {
      console.error('Rate Limited:', error.message);
      const retryAfter = error.getRetryAfter();
      console.log(`Retry after ${retryAfter} seconds`);
      // Implement retry logic
      
    } else if (error instanceof HttpException) {
      console.error('HTTP Error:', error.statusCode, error.message);
      // Handle server errors (retry with backoff)
      
    } else {
      console.error('Unexpected Error:', error);
      // Handle unexpected errors
    }
    
    throw error; // Re-throw if needed
  }
}
```

## Configuration

### Client Configuration

```typescript
const client = new SenderClient({
  apiKey: 'your-api-key',           // Required: API key
  baseURL: 'https://api.sender.net/v2',  // Optional: API base URL
  timeout: 30000,                   // Optional: Request timeout (ms)
  retries: 3,                       // Optional: Retry attempts
  debug: false                      // Optional: Debug mode
});
```

### Environment Variables

```bash
# API Key
SENDER_API_KEY=your-api-key-here

# Optional: Custom API URL
SENDER_BASE_URL=https://api.sender.net/v2
```

### Configuration Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `apiKey` | string | - | **Required**: Your Sender.net API key |
| `baseURL` | string | `https://api.sender.net/v2` | API base URL |
| `timeout` | number | `30000` | Request timeout in milliseconds |
| `retries` | number | `3` | Number of retry attempts for failed requests |
| `debug` | boolean | `false` | Enable debug logging |

## Validation

The library uses Zod for runtime validation with detailed error messages:

### Email Validation

```typescript
// ✅ Valid emails
'user@sender.net'
'user.name+tag@domain.co.uk'

// ❌ Invalid emails
'invalid-email'
'user@'
''
```


## Testing

### Running Tests

```bash
npm test              # Run all tests
npm run test:watch    # Run tests in watch mode
npm run test:coverage # Run tests with coverage report
```

### Test Structure

The library includes comprehensive tests:

- **Unit tests**: Individual component testing
- **Integration tests**: End-to-end workflow testing
- **Validation tests**: Schema and error handling testing

### Mock Testing

For testing your application, you can mock the SenderClient:

```typescript
// Jest example
jest.mock('@sendernet/sender-transactional-nodejs', () => ({
  SenderClient: jest.fn().mockImplementation(() => ({
    email: jest.fn().mockReturnValue({
      from: jest.fn().mockReturnThis(),
      to: jest.fn().mockReturnThis(),
      subject: jest.fn().mockReturnThis(),
      text: jest.fn().mockReturnThis(),
      send: jest.fn().mockResolvedValue({ emailId: 'mock-id' })
    })
  }))
}));
```

## API Reference

### SenderClient

#### Constructor

```typescript
new SenderClient(config: SenderConfig)
```

#### Methods

- `email()`: Returns a new EmailBuilder instance
- `getMessageStatus(emailId: string)`: Get status of a queued message

### EmailBuilder

#### Required Methods

- `.from(email: string, name?: string)`: Set sender
- `.to(recipient: Recipient)`: Set recipient
- `.subject(subject: string)`: Set email subject

#### Content Methods

- `.text(content: string)`: Set plain text content
- `.html(content: string)`: Set HTML content

#### Optional Methods

- `.replyTo(email: string, name?: string)`: Set reply-to email
- `.attachments(attachments: Attachment[])`: Add attachments
- `.headers(headers: Header[])`: Add custom headers
- `.addHeader(name: string, value: string)`: Add single header
- `.variables(variables: Record<string, any>)`: Set template variables
- `.addVariable(name: string, value: any)`: Add single variable

#### Send Methods

- `.send()`: Send email immediately

### Types

```typescript
interface SenderConfig {
  apiKey: string;
  baseURL?: string;
  timeout?: number;
  retries?: number;
  debug?: boolean;
}

interface Recipient {
  email: string;
  name?: string;
}

interface SendResponse {
  emailId: string;
  message: string;
  success: boolean;
}

interface QueuedResponse {
  emailId: string;
  queueId: string;
  status: 'queued' | 'processing' | 'sent' | 'failed';
}
```

---

For more examples and advanced usage patterns, see the [examples directory](examples/).
