import 'dotenv/config';
import { SenderClient, UrlAttachment } from '@sendernet/sender-transactional-nodejs';

/**
 * URL attachment example
 * The API will fetch the file from the provided URL
 */

const client = new SenderClient({
  apiKey: process.env.SENDER_API_KEY!
});

const urlAttachment = new UrlAttachment(
  'sample-document.pdf',
  'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf'
);

const response = await client.email()
  .from(process.env.SENDER_EMAIL!, 'Document Service')
  .to({ email: process.env.RECIPIENT_EMAIL! })
  .subject('Document Delivery')
  .text('Please find the requested document attached.')
  .html(`
    <h2>Document Delivery</h2>
    <p>Hello,</p>
    <p>Please find the requested document attached to this email.</p>
    <p><strong>Document:</strong> sample-document.pdf</p>
    <p>If you have any questions, please don't hesitate to contact us.</p>
    <p>Best regards,<br>Document Service Team</p>
  `)
  .attachments([urlAttachment])
  .send();

console.log('Email with URL attachment sent!');
console.log('Email ID:', response.emailId);
console.log('Attachment:', urlAttachment.filename, 'from', urlAttachment.url);
