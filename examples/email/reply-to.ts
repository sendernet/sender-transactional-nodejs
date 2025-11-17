import 'dotenv/config';
import { SenderClient } from '@sendernet/sender-transactional-nodejs';

/**
 * Reply-To example
 * Demonstrates setting a different reply address for email responses
 */

const client = new SenderClient({
  apiKey: process.env.SENDER_API_KEY!
});

// Example 1: Customer support email with reply-to
console.log('Sending customer support email with reply-to...');

const response1 = await client.email()
  .from('noreply@example.com', 'Example App')
  .replyTo('support@example.com', 'Customer Support')
  .to({ email: process.env.RECIPIENT_EMAIL! })
  .subject('Your Support Request #12345')
  .text(`
    Hello,
    
    Thank you for contacting our support team. We have received your request and will respond within 24 hours.
    
    Request ID: #12345
    Message: In Progress
    
    If you need immediate assistance, please reply to this email.
    
    Best regards,
    Customer Support Team
  `)
  .html(`
    <h2>Support Request Received</h2>
    
    <p>Hello,</p>
    
    <p>Thank you for contacting our support team. We have received your request and will respond within 24 hours.</p>
    
    <div style="background-color: #f8f9fa; padding: 15px; border-radius: 5px; margin: 20px 0;">
      <p><strong>Request ID:</strong> #12345</p>
      <p><strong>Message:</strong> <span style="color: #28a745;">In Progress</span></p>
    </div>
    
    <p>If you need immediate assistance, please reply to this email.</p>
    
    <p>Best regards,<br>Customer Support Team</p>
  `)
  .send();

console.log('Support email sent:', response1.emailId);
console.log('Replies will go to: support@example.com');

// Example 2: Newsletter with different reply address
console.log('\nSending newsletter with reply-to...');

const response2 = await client.email()
  .from('newsletter@example.com', 'Tech Weekly')
  .replyTo('feedback@example.com', 'Editorial Team')
  .to({ email: process.env.RECIPIENT_EMAIL! })
  .subject('Tech Weekly #47 - AI Developments')
  .html(`
    <h1>Tech Weekly #47</h1>
    <p><em>Your weekly dose of technology news</em></p>
    
    <h2>This Week's Highlights</h2>
    <ul>
      <li>New AI model breaks performance records</li>
      <li>Space technology advances continue</li>
      <li>Programming language updates released</li>
    </ul>
    
    <div style="background-color: #e3f2fd; padding: 15px; border-radius: 5px; margin: 20px 0;">
      <h3>We Want Your Feedback!</h3>
      <p>What topics would you like to see covered? Reply to this email and let us know!</p>
    </div>
    
    <p>Happy reading!</p>
    <p>The Editorial Team</p>
    
    <hr style="margin: 30px 0;">
    <p style="font-size: 12px; color: #666;">
      You're receiving this because you subscribed to Tech Weekly.
      <a href="mailto:feedback@example.com">Send feedback</a> | 
      <a href="#">Unsubscribe</a>
    </p>
  `)
  .send();

console.log('Newsletter sent:', response2.emailId);
console.log('Replies will go to: feedback@example.com');

// Example 3: Transactional email with personal reply-to
console.log('\nSending invoice with personal reply-to...');

const response3 = await client.email()
  .from('billing@example.com', 'Example Billing')
  .replyTo('john.doe@example.com', 'John Doe - Account Manager')
  .to({ email: process.env.RECIPIENT_EMAIL! })
  .subject('Invoice #INV-2024-001 - $299.99')
  .html(`
    <h1>Invoice #INV-2024-001</h1>
    
    <p>Dear Valued Customer,</p>
    
    <p>Please find your invoice details below:</p>
    
    <table style="border-collapse: collapse; width: 100%; margin: 20px 0;">
      <tr style="background-color: #f8f9fa;">
        <th style="border: 1px solid #ddd; padding: 12px; text-align: left;">Description</th>
        <th style="border: 1px solid #ddd; padding: 12px; text-align: right;">Amount</th>
      </tr>
      <tr>
        <td style="border: 1px solid #ddd; padding: 12px;">Premium Subscription (Annual)</td>
        <td style="border: 1px solid #ddd; padding: 12px; text-align: right;">$299.99</td>
      </tr>
      <tr style="background-color: #f8f9fa; font-weight: bold;">
        <td style="border: 1px solid #ddd; padding: 12px;">Total</td>
        <td style="border: 1px solid #ddd; padding: 12px; text-align: right;">$299.99</td>
      </tr>
    </table>
    
    <p>Payment is due within 30 days. If you have any questions about this invoice, please reply to this email.</p>
    
    <p>Best regards,<br>John Doe<br>Account Manager</p>
  `)
  .send();

console.log('Invoice sent:', response3.emailId);
console.log('Replies will go to: john.doe@example.com');

console.log('\nAll reply-to examples completed!');
console.log('\n💡 Reply-To Benefits:');
console.log('  • Separate sending address from reply address');
console.log('  • Route responses to appropriate departments');
console.log('  • Maintain professional sender reputation');
console.log('  • Enable personalized customer communication');
