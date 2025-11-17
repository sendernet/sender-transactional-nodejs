# Examples

This directory contains practical examples demonstrating how to use the Sender Transactional Node.js library.

## Setup

1. **Install dependencies** (if running from source):
   ```bash
   npm install
   ```

2. **Configure environment**:
   ```bash
   cp .env.example .env
   # Edit .env with your actual values
   ```

3. **Install tsx for running TypeScript examples**:
   ```bash
   npm install -g tsx
   # or use npx tsx
   ```

## Environment Variables

Create a `.env` file in the examples directory with:

```env
SENDER_API_KEY=your-api-key-here
SENDER_EMAIL=sender@yourdomain.com
RECIPIENT_EMAIL=recipient@example.com
```

## Examples Overview

### Email Examples (`/email/`)

- **`minimal.ts`** - Simplest possible email sending
- **`html-email.ts`** - Rich HTML email with styling
- **`template-variables.ts`** - Email personalization with variables
- **`reply-to.ts`** - Setting reply-to addresses for responses
- **`async-sending.ts`** - Queued/asynchronous email sending

### Attachment Examples (`/attachments/`)

- **`url-attachment.ts`** - Attach files from URLs
- **`base64-attachment.ts`** - Embed files as base64

### 🏷️ Header Examples (`/headers/`)

- **`custom-headers.ts`** - Add custom headers for tracking and categorization

### 🛡️ Error Handling

- **`error-handling.ts`** - Comprehensive error handling patterns

## Running Examples

### Individual Examples

```bash
# Basic email sending
npx tsx examples/email/minimal.ts

# HTML email
npx tsx examples/email/html-email.ts

# Async sending
npx tsx examples/email/async-sending.ts

# URL attachments
npx tsx examples/attachments/url-attachment.ts

# Base64 attachments
npx tsx examples/attachments/base64-attachment.ts

# Custom headers
npx tsx examples/headers/custom-headers.ts

# Error handling
npx tsx examples/error-handling.ts
```

### All Examples

```bash
# Run all examples (requires valid API credentials)
for file in examples/**/*.ts; do
  echo "Running $file..."
  npx tsx "$file"
  echo "---"
done
```

## Example Structure

Each example follows this pattern:

```typescript
import 'dotenv/config';
import { SenderClient } from '@sendernet/sender-transactional-nodejs';

const client = new SenderClient({
  apiKey: process.env.SENDER_API_KEY!
});

// Example code here
```

## Notes

- **API Key**: All examples require a valid Sender.net API key
- **Email Addresses**: Use verified sender addresses and real recipient addresses for testing
- **Rate Limits**: Be mindful of API rate limits when running multiple examples
- **Error Handling**: Most examples include basic error handling for demonstration

## Troubleshooting

### Common Issues

1. **"API key is required"**
   - Ensure `SENDER_API_KEY` is set in your `.env` file

2. **Validation errors**
   - Check that email addresses are valid
   - Ensure sender email is verified in your Sender.net account

3. **Rate limiting**
   - Wait between requests or implement retry logic
   - Consider using async sending for bulk operations

4. **TypeScript errors**
   - Install dependencies: `npm install`
   - Use tsx or compile TypeScript first: `npx tsc examples/email/minimal.ts`

### Getting Help

- Check the [main documentation](../GUIDE.md)
- Review error messages carefully - they provide specific guidance
- Test with the minimal example first before trying complex features

## Contributing Examples

When adding new examples:

1. Follow the existing naming pattern
2. Include proper documentation comments
3. Add error handling
4. Use environment variables for sensitive data
5. Test thoroughly before submitting
