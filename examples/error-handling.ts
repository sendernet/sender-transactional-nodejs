import 'dotenv/config';
import { 
  SenderClient, 
  ValidationException, 
  RateLimitException, 
  HttpException 
} from '@sendernet/sender-transactional-nodejs';

/**
 * Error handling examples
 * Demonstrates how to handle different types of errors
 */

const client = new SenderClient({
  apiKey: process.env.SENDER_API_KEY!
});

async function demonstrateValidationError() {
  console.log('🔍 Testing validation error...');
  
  try {
    // This will cause a validation error (invalid email)
    await client.email()
      .from('invalid-email-format')  // Invalid email
      .to({ email: process.env.RECIPIENT_EMAIL! })
      .subject('Test')
      .text('This should fail validation')
      .send();
      
  } catch (error) {
    if (error instanceof ValidationException) {
      console.log('Validation Error caught:');
      console.log('  First error:', error.getFirstError());
      console.log('  All errors:', error.getErrorMessages());
      console.log('  Error details:', error.getErrors());
    } else {
      console.log('Unexpected error:', error);
    }
  }
}

async function demonstrateSuccessfulSend() {
  console.log('\nTesting successful send...');
  
  try {
    const response = await client.email()
      .from(process.env.SENDER_EMAIL!, 'Error Demo')
      .to({ email: process.env.RECIPIENT_EMAIL! })
      .subject('Error Handling Demo - Success')
      .text('This email should send successfully!')
      .send();
      
    console.log('Email sent successfully!');
    console.log('  Email ID:', response.emailId);
    
  } catch (error) {
    if (error instanceof ValidationException) {
      console.log('Validation Error:', error.getErrorMessages());
    } else if (error instanceof RateLimitException) {
      console.log('Rate Limited:', error.message);
      console.log('  Retry after:', error.getRetryAfter(), 'seconds');
    } else if (error instanceof HttpException) {
      console.log('HTTP Error:', error.statusCode, error.message);
    } else {
      console.log('Unexpected Error:', error);
    }
  }
}

async function demonstrateComprehensiveErrorHandling() {
  console.log('\nComprehensive error handling example...');
  
  const emails = [
    // Valid email
    {
      from: process.env.SENDER_EMAIL!,
      to: process.env.RECIPIENT_EMAIL!,
      subject: 'Valid Email',
      text: 'This should work'
    },
    // Invalid email (validation error)
    {
      from: 'invalid-email',
      to: process.env.RECIPIENT_EMAIL!,
      subject: 'Invalid Email',
      text: 'This should fail'
    }
  ];
  
  for (let i = 0; i < emails.length; i++) {
    const emailData = emails[i];
    console.log(`\nSending email ${i + 1}...`);
    
    try {
      const response = await client.email()
        .from(emailData.from, 'Error Demo')
        .to({ email: emailData.to })
        .subject(emailData.subject)
        .text(emailData.text)
        .send();
        
      console.log(`Email ${i + 1} sent:`, response.emailId);
      
    } catch (error) {
      console.log(`Email ${i + 1} failed:`);
      
      if (error instanceof ValidationException) {
        console.log('  Type: Validation Error');
        console.log('  Details:', error.getFirstError());
      } else if (error instanceof RateLimitException) {
        console.log('  Type: Rate Limit Error');
        console.log('  Retry after:', error.getRetryAfter(), 'seconds');
      } else if (error instanceof HttpException) {
        console.log('  Type: HTTP Error');
        console.log('  Message:', error.statusCode);
        console.log('  Message:', error.message);
      } else {
        console.log('  Type: Unknown Error');
        console.log('  Details:', error);
      }
    }
  }
}

// Run demonstrations
async function runDemo() {
  console.log('Starting error handling demonstrations...\n');
  
  await demonstrateValidationError();
  await demonstrateSuccessfulSend();
  await demonstrateComprehensiveErrorHandling();
  
  console.log('\nError handling demonstration completed!');
}

runDemo().catch(console.error);
