
import React from 'react';

const ContactPage: React.FC = () => {
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert("Thank you for your message! We will get back to you shortly.");
        // In a real app, this would dispatch an action to send the form data.
        const form = e.target as HTMLFormElement;
        form.reset();
    };

  return (
    <div className="bg-brand-light">
      <div className="container mx-auto px-6 py-16">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-brand-dark">Get In Touch</h1>
          <p className="font-sans text-gray-600 mt-4 max-w-2xl mx-auto">
            We would love to hear from you. Whether you have a question about our collections, a custom design inquiry, or just want to say hello, please feel free to reach out.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-16">
          <div className="bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-2xl font-serif font-bold text-brand-dark mb-6">Contact Us</h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
                <input type="text" id="name" name="name" required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2 focus:ring-brand-gold focus:border-brand-gold"/>
              </div>
              <div className="mb-4">
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                <input type="email" id="email" name="email" required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2 focus:ring-brand-gold focus:border-brand-gold"/>
              </div>
              <div className="mb-4">
                <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
                <textarea id="message" name="message" rows={5} required className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-2 focus:ring-brand-gold focus:border-brand-gold"></textarea>
              </div>
              <button type="submit" className="w-full bg-brand-dark text-white font-bold py-3 px-8 rounded-md hover:bg-brand-gold hover:text-brand-dark transition-colors duration-300">
                Send Message
              </button>
            </form>
          </div>
          
          <div className="space-y-8">
              <div className="bg-white p-8 rounded-lg shadow-md">
                <h3 className="text-xl font-serif font-semibold text-brand-dark">Our Boutique</h3>
                <p className="font-sans text-gray-600 mt-2">
                  123 Elegance Avenue,<br/>
                  Jewel City, JC 12345
                </p>
              </div>
              <div className="bg-white p-8 rounded-lg shadow-md">
                <h3 className="text-xl font-serif font-semibold text-brand-dark">Customer Service</h3>
                <p className="font-sans text-gray-600 mt-2">
                  <strong>Email:</strong> support@aurajewels.com<br/>
                  <strong>Phone:</strong> +1 (234) 567-8901
                </p>
              </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
