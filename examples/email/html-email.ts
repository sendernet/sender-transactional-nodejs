import 'dotenv/config';
import { SenderClient } from '@sendernet/sender-transactional-nodejs';

/**
 * HTML email example with both text and HTML content
 */

const client = new SenderClient({
  apiKey: process.env.SENDER_API_KEY!
});

const response = await client.email()
  .from(process.env.SENDER_EMAIL!, 'Your Company')
  .to({ 
    email: process.env.RECIPIENT_EMAIL!, 
    name: 'Valued Customer' 
  })
  .subject('Welcome to Our Service!')
  .text(`
    Welcome to Our Service!
    
    Thank you for joining us. We're excited to have you on board!
    
    Best regards,
    The Team
  `)
  .html(`
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <title>Welcome Email</title>
      </head>
      <body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background-color: #f8f9fa; padding: 20px; text-align: center;">
          <h1 style="color: #333; margin: 0;">Welcome to Our Service! 🎉</h1>
        </div>
        
        <div style="padding: 20px;">
          <p>Dear Valued Customer,</p>
          
          <p>Thank you for joining us. We're excited to have you on board!</p>
          
          <div style="background-color: #e3f2fd; padding: 15px; border-radius: 5px; margin: 20px 0;">
            <p style="margin: 0;"><strong>What's next?</strong></p>
            <ul style="margin: 10px 0;">
              <li>Complete your profile setup</li>
              <li>Explore our features</li>
              <li>Contact support if you need help</li>
            </ul>
          </div>
          
          <p>Best regards,<br>The Team</p>
        </div>
        
        <div style="background-color: #f8f9fa; padding: 15px; text-align: center; font-size: 12px; color: #666;">
          <p>This email was sent by Your Company</p>
        </div>
      </body>
    </html>
  `)
  .send();

console.log('HTML email sent successfully!');
console.log('Email ID:', response.emailId);
