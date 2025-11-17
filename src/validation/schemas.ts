import { z } from 'zod';

// Email validation schema
export const emailSchema = z.string()
  .email('Invalid email format')
  .min(1, 'Email cannot be empty')
  .max(254, 'Email address too long')
  .refine(
    (email) => {
      // Additional validation for common email issues
      const parts = email.split('@');
      if (parts.length !== 2) return false;
      const [local, domain] = parts;
      
      // Local part validation
      if (local.length > 64) return false;
      if (local.startsWith('.') || local.endsWith('.')) return false;
      if (local.includes('..')) return false;
      
      // Domain validation
      if (domain.length > 253) return false;
      if (domain.startsWith('-') || domain.endsWith('-')) return false;
      if (!domain.includes('.')) return false;
      
      return true;
    },
    { message: 'Invalid email format' }
  );

// Recipient schema
export const recipientSchema = z.object({
  email: emailSchema,
  name: z.string().optional()
});

// Header schema
export const headerSchema = z.object({
  name: z.string()
    .min(1, 'Header name cannot be empty')
    .regex(/^[a-zA-Z0-9-_]+$/, 'Header name contains invalid characters'),
  value: z.string()
    .min(1, 'Header value cannot be empty')
});

// Variables schema
export const variablesSchema = z.record(z.any()).optional();

// Email content schema
export const emailContentSchema = z.object({
  from: recipientSchema,
  to: recipientSchema,
  reply_to: recipientSchema.optional(),
  subject: z.string()
    .min(1, 'Subject is required')
    .max(998, 'Subject too long'),
  text: z.string().optional(),
  html: z.string().optional(),
  attachments: z.array(z.any()).optional(),
  headers: z.array(headerSchema).optional(),
  variables: variablesSchema
}).refine(
  (data) => data.text || data.html,
  {
    message: 'Either text or html content is required',
    path: ['content']
  }
);

// URL validation schema
export const urlSchema = z.string()
  .url('Invalid URL format')
  .regex(/^https?:\/\//, 'URL must use HTTP or HTTPS protocol');

// Base64 validation schema
export const base64Schema = z.string()
  .regex(/^[A-Za-z0-9+/]*={0,2}$/, 'Invalid base64 format')
  .refine(
    (value) => value.length % 4 === 0,
    'Base64 string length must be multiple of 4'
  );

// Filename validation schema
export const filenameSchema = z.string()
  .min(1, 'Filename cannot be empty')
  .max(255, 'Filename too long')
  .regex(/^[^<>:"/\\|?*\x00-\x1f]+$/, 'Filename contains invalid characters');
