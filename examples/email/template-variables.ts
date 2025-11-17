import 'dotenv/config';
import { SenderClient } from '@sendernet/sender-transactional-nodejs';

/**
 * Template variables example
 * Demonstrates personalization using template variables
 */

const client = new SenderClient({
  apiKey: process.env.SENDER_API_KEY!
});

// Example 1: Basic personalization
console.log('Sending personalized welcome email...');

const response1 = await client.email()
  .from(process.env.SENDER_EMAIL!, 'Welcome Team')
  .to({ email: process.env.RECIPIENT_EMAIL! })
  .subject('Welcome to {{company}}, {{name}}!')
  .text(`
    Hello {{name}},
    
    Welcome to {{company}}! We're excited to have you on board.
    
    Your account details:
    - Username: {{username}}
    - Account Type: {{account_type}}
    - Member Since: {{join_date}}
    
    Best regards,
    The {{company}} Team
  `)
  .html(`
    <h1>Welcome to {{company}}, {{name}}! 🎉</h1>
    
    <p>Hello {{name}},</p>
    
    <p>Welcome to <strong>{{company}}</strong>! We're excited to have you on board.</p>
    
    <div style="background-color: #f8f9fa; padding: 15px; border-radius: 5px; margin: 20px 0;">
      <h3>Your Account Details:</h3>
      <ul>
        <li><strong>Username:</strong> {{username}}</li>
        <li><strong>Account Type:</strong> {{account_type}}</li>
        <li><strong>Member Since:</strong> {{join_date}}</li>
      </ul>
    </div>
    
    <p>Best regards,<br>The {{company}} Team</p>
  `)
  .variables({
    name: 'John Doe',
    company: 'Acme Corporation',
    username: 'john.doe',
    account_type: 'Premium',
    join_date: new Date().toLocaleDateString()
  })
  .send();

console.log('Personalized email sent:', response1.emailId);

// Example 2: E-commerce order confirmation
console.log('\nSending order confirmation with variables...');

const response2 = await client.email()
  .from(process.env.SENDER_EMAIL!, 'Acme Store')
  .to({ email: process.env.RECIPIENT_EMAIL! })
  .subject('Order #{{order_id}} Confirmed - {{total_amount}}')
  .html(`
    <h1>Order Confirmation #{{order_id}}</h1>
    
    <p>Hi {{customer_name}},</p>
    
    <p>Thank you for your order! Here are the details:</p>
    
    <div style="border: 1px solid #ddd; padding: 20px; margin: 20px 0;">
      <h3>Order Summary</h3>
      <p><strong>Order ID:</strong> {{order_id}}</p>
      <p><strong>Date:</strong> {{order_date}}</p>
      <p><strong>Items:</strong> {{item_count}} items</p>
      <p><strong>Total:</strong> {{total_amount}}</p>
      <p><strong>Shipping:</strong> {{shipping_method}}</p>
      <p><strong>Estimated Delivery:</strong> {{delivery_date}}</p>
    </div>
    
    <p>We'll send you tracking information once your order ships.</p>
    
    <p>Thank you for shopping with us!</p>
  `)
  .addVariable('customer_name', 'Jane Smith')
  .addVariable('order_id', 'ORD-2024-001')
  .addVariable('order_date', new Date().toLocaleDateString())
  .addVariable('item_count', 3)
  .addVariable('total_amount', '$127.99')
  .addVariable('shipping_method', 'Express Delivery')
  .addVariable('delivery_date', '2-3 business days')
  .send();

console.log('Order confirmation sent:', response2.emailId);

// Example 3: Newsletter with dynamic content
console.log('\nSending newsletter with conditional content...');

const response3 = await client.email()
  .from(process.env.SENDER_EMAIL!, 'Tech Newsletter')
  .to({ email: process.env.RECIPIENT_EMAIL! })
  .subject('{{newsletter_title}} - {{edition_date}}')
  .html(`
    <h1>{{newsletter_title}}</h1>
    <p><em>{{edition_date}}</em></p>
    
    <p>Hello {{subscriber_name}},</p>
    
    <h2>This Week's Highlights</h2>
    <ul>
      <li>{{highlight_1}}</li>
      <li>{{highlight_2}}</li>
      <li>{{highlight_3}}</li>
    </ul>
    
    <div style="background-color: #e3f2fd; padding: 15px; border-radius: 5px; margin: 20px 0;">
      <h3>Subscriber Stats</h3>
      <p>You've been subscribed for <strong>{{days_subscribed}}</strong> days</p>
      <p>You're one of <strong>{{total_subscribers}}</strong> awesome subscribers!</p>
    </div>
    
    <p>Have feedback? Reply to this email - we read every message!</p>
    
    <p>Happy coding!<br>The Tech Newsletter Team</p>
  `)
  .variables({
    newsletter_title: 'Weekly Tech Digest',
    edition_date: 'November 13, 2024',
    subscriber_name: 'Tech Enthusiast',
    highlight_1: 'New JavaScript framework released',
    highlight_2: 'AI coding assistants getting smarter',
    highlight_3: 'Cloud computing trends for 2025',
    days_subscribed: 127,
    total_subscribers: '15,432'
  })
  .send();

console.log('Newsletter sent:', response3.emailId);

console.log('\nAll template variable examples completed!');
console.log('\nVariable substitution happens server-side by the Sender.net API.');
console.log('Use {{variable_name}} syntax in your email content.');
