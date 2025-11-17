import 'dotenv/config';
import { SenderClient, Header } from '@sendernet/sender-transactional-nodejs';

/**
 * Custom headers example
 * Demonstrates adding custom headers for tracking, priority, and categorization
 */

const client = new SenderClient({
  apiKey: process.env.SENDER_API_KEY!
});

// Method 1: Using Header class
const headers = [
  new Header('X-Priority', 'high'),
  new Header('X-Category', 'system-alert'),
  new Header('X-Campaign-ID', 'welcome-series-001')
];

const response = await client.email()
  .from(process.env.SENDER_EMAIL!, 'System Alerts')
  .to({ email: process.env.RECIPIENT_EMAIL! })
  .subject('🚨 High Priority System Alert')
  .text(`
    SYSTEM ALERT
    
    Priority: High
    Category: System Alert
    Campaign: Welcome Series
    
    This is a high-priority system notification with custom headers.
    
    The following custom headers have been added:
    - X-Priority: high
    - X-Category: system-alert  
    - X-Campaign-ID: welcome-series-001
    
    These headers can be used for:
    - Email client filtering
    - Analytics and tracking
    - Automated processing
    
    System Team
  `)
  .headers(headers)
  .send();

console.log('Email with custom headers sent!');
console.log('Email ID:', response.emailId);
console.log('Custom headers added:');
headers.forEach(header => {
  console.log(`  ${header.name}: ${header.value}`);
});

// Method 2: Using addHeader method
console.log('\n📤 Sending second email with addHeader method...');

const response2 = await client.email()
  .from(process.env.SENDER_EMAIL!, 'Marketing Team')
  .to({ email: process.env.RECIPIENT_EMAIL! })
  .subject('Newsletter Subscription Confirmed')
  .html(`
    <h2>Subscription Confirmed! 📧</h2>
    <p>Thank you for subscribing to our newsletter.</p>
    <p>This email includes tracking headers for analytics.</p>
  `)
  .addHeader('X-Mailer', 'sender-transactional-nodejs')
  .addHeader('X-Newsletter-Type', 'weekly')
  .addHeader('X-Tracking-ID', 'track_' + Date.now())
  .send();

console.log('Second email sent with addHeader method!');
console.log('Email ID:', response2.emailId);
