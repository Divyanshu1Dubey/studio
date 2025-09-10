import ContactForm from "@/components/ContactForm";
import { Mail } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us | SS TechFarming',
  description: 'Get in touch with the SS TechFarming team for inquiries, support, or partnership opportunities.',
};

export default function ContactPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center justify-center p-3 bg-primary/20 rounded-full mb-4">
            <Mail className="h-10 w-10 text-primary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold font-headline">
            Get In Touch
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            We're here to help. Whether you have a question about our products, need assistance with our services, or want to explore partnership opportunities, please reach out to us.
          </p>
        </div>

        <div className="mt-12 max-w-2xl mx-auto">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
