import 'dotenv/config';
import { SenderClient } from '@sendernet/sender-transactional-nodejs';

/**
 * Minimal email sending example
 * 
 * Before running:
 * 1. Copy .env.example to .env
 * 2. Fill in your SENDER_API_KEY and email addresses
 * 3. Run: npx tsx examples/email/minimal.ts
 */

const client = new SenderClient({
  apiKey: process.env.SENDER_API_KEY!
});

const response = await client.email()
  .from(process.env.SENDER_EMAIL!, 'Your App')
  .to({ email: process.env.RECIPIENT_EMAIL! })
  .subject('Hello from Sender!')
  .text('This is a minimal email example.')
  .send();

console.log('Email sent successfully!');
console.log('Email ID:', response.emailId);
console.log('Message:', response.message);
