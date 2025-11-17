# Sender Transactional Node.js

[![Build Status](https://github.com/sendernet/sender-transactional-nodejs/actions/workflows/nodejs.yml/badge.svg)](https://github.com/sendernet/sender-transactional-nodejs/actions/workflows/nodejs.yml)
[![npm version](https://badge.fury.io/js/%40sendernet%2Fsender-transactional-nodejs.svg)](https://badge.fury.io/js/%40sendernet%2Fsender-transactional-nodejs)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A lightweight, TypeScript-first transactional email library for Node.js.


## Requirements

- Node.js 18+ (for native fetch support)
- TypeScript 4.5+ (for development)

## Installation

```bash
npm install @sendernet/sender-transactional-nodejs
```

## Quick Start

```typescript
import { SenderClient } from '@sendernet/sender-transactional-nodejs';

const client = new SenderClient({
  apiKey: 'your-api-key' // or set SENDER_API_KEY env var
});

const response = await client.email()
  .from('sender@example.com', 'Your App')
  .to({ email: 'user@example.com', name: 'John Doe' })
  .subject('Welcome {{name}}!')
  .text('Thank you for signing up, {{name}}!')
  .variables({ name: 'John Doe' })
  .send();

console.log('Email sent:', response.messageId);
```

## Documentation

- **[Complete Guide](GUIDE.md)** - Comprehensive usage documentation
- **[Examples](examples/)** - Code examples and use cases
- **[API Reference](GUIDE.md#api-reference)** - Detailed API documentation



## Error Handling

The library provides detailed error information through custom exception classes:

```typescript
import { ValidationException, RateLimitException, HttpException } from '@sendernet/sender-transactional-nodejs';

try {
  await client.email().send();
} catch (error) {
  if (error instanceof ValidationException) {
    console.log('Validation errors:', error.getErrorMessages());
  } else if (error instanceof RateLimitException) {
    console.log('Rate limited, retry after:', error.getRetryAfter());
  }
}
```

## Testing

```bash
npm test              # Run all tests
npm run test:watch    # Run tests in watch mode
npm run build         # Build TypeScript
npm run lint          # Run ESLint
```


## License

MIT License - see [LICENSE](LICENSE) file for details.

## Support

- **Issues**: [GitHub Issues](https://github.com/your-org/sender-transactional-nodejs/issues)
- **Documentation**: [Complete Guide](GUIDE.md)
- **Examples**: [Example Code](examples/)
