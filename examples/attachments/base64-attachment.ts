import 'dotenv/config';
import { SenderClient, Base64Attachment } from '@sendernet/sender-transactional-nodejs';

/**
 * Base64 attachment example
 * File content is embedded directly in the email
 */

const client = new SenderClient({
  apiKey: process.env.SENDER_API_KEY!
});

// Create a simple text file as base64
const textContent = 'Hello! This is a sample text file created for the email attachment example.\n\nBest regards,\nThe Development Team';
const base64Content = Buffer.from(textContent, 'utf8').toString('base64');

const base64Attachment = new Base64Attachment(
  'welcome-message.txt',
  base64Content,
  'text/plain'  // MIME type (optional - will be auto-detected)
);

console.log('Created attachment:', base64Attachment.filename);
console.log('MIME type:', base64Attachment.mimeType);
console.log('Content size:', base64Content.length, 'characters');

const response = await client.email()
  .from(process.env.SENDER_EMAIL!, 'File Service')
  .to({ email: process.env.RECIPIENT_EMAIL! })
  .subject('File Attachment - Base64 Example')
  .text('Please find the welcome message file attached.')
  .html(`
    <h2>File Attachment Example</h2>
    <p>Hello,</p>
    <p>This email demonstrates sending a file attachment using base64 encoding.</p>
    <p><strong>Attached file:</strong> ${base64Attachment.filename}</p>
    <p><strong>File type:</strong> ${base64Attachment.mimeType}</p>
    <p>The file content is embedded directly in the email and doesn't require an external URL.</p>
    <p>Best regards,<br>File Service Team</p>
  `)
  .attachments([base64Attachment])
  .send();

console.log('Email with base64 attachment sent!');
console.log('Email ID:', response.emailId);
