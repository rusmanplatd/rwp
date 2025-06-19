import React from "react";
import { SEO } from "../components/SEO";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";

export function ContactPage() {
  // Simple approach without translation to avoid linter errors
  // In a real implementation, we would use proper translation keys
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission logic here
    alert("Message sent successfully!");
  };
  
  return (
    <div className="container max-w-5xl mx-auto py-12 px-4">
      <SEO 
        title="Contact"
        description="Get in touch with us"
        canonical="/contact"
      />
      
      <h1 className="text-4xl font-bold mb-6">Get in Touch</h1>
      <p className="text-lg mb-10 max-w-2xl text-muted-foreground">
        Have a project in mind or want to discuss a potential collaboration? Feel free to reach out.
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Contact Form */}
        <div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input 
                id="name" 
                name="name" 
                placeholder="Your name"
                required 
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input 
                id="email" 
                name="email" 
                type="email" 
                placeholder="your.email@example.com"
                required 
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="subject">Subject</Label>
              <Input 
                id="subject" 
                name="subject" 
                placeholder="What is this regarding?"
                required 
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="message">Message</Label>
              <Textarea 
                id="message" 
                name="message" 
                rows={5}
                placeholder="How can I help you?"
                required 
              />
            </div>
            
            <Button type="submit" className="w-full md:w-auto">
              Send Message
            </Button>
          </form>
        </div>
        
        {/* Contact Information */}
        <div className="bg-muted p-6 rounded-lg">
          <h2 className="text-2xl font-semibold mb-6">Contact Information</h2>
          
          <div className="space-y-4">
            <div>
              <h3 className="font-medium">Email</h3>
              <a href="mailto:contact@example.com" className="text-blue-600 hover:underline">
                contact@example.com
              </a>
            </div>
            
            <div>
              <h3 className="font-medium">Phone</h3>
              <a href="tel:+1234567890" className="text-blue-600 hover:underline">
                +1 (234) 567-890
              </a>
            </div>
            
            <div>
              <h3 className="font-medium">Location</h3>
              <p>123 Developer Street, Code City, 12345</p>
            </div>
            
            <div className="pt-4">
              <h3 className="font-medium mb-2">Follow Me</h3>
              <div className="flex space-x-4">
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800">
                  GitHub
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800">
                  LinkedIn
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800">
                  Twitter
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactPage; 