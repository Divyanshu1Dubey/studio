'use server';

import { z } from 'zod';

const contactFormSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  message: z.string(),
});

export async function submitContactForm(values: z.infer<typeof contactFormSchema>) {
  // In a real application, you would process this data:
  // - Validate it again on the server
  // - Send an email
  // - Save to a database
  console.log('Contact form submitted:', values);

  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // For this example, we'll just return a success message.
  // We can also simulate an error.
  if (values.email.includes('error')) {
    return {
        success: false,
        message: 'This email address is blocked.'
    }
  }

  return {
    success: true,
  };
}
