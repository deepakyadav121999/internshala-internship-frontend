'use client';

import { useState } from 'react';
import { Input, Textarea, Button } from '@heroui/react';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for contacting us! We will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="bg-gray-50 rounded-lg p-8">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Send us a Message</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <Input
          type="text"
          label="Your Name"
          name="name"
          isRequired
          value={formData.name}
          onChange={handleChange}
          color="success"
          variant="bordered"
        />
        <Input
          type="email"
          label="Email Address"
          name="email"
          isRequired
          value={formData.email}
          onChange={handleChange}
          color="success"
          variant="bordered"
        />
        <Input
          type="text"
          label="Subject"
          name="subject"
          isRequired
          value={formData.subject}
          onChange={handleChange}
          color="success"
          variant="bordered"
        />
        <Textarea
          label="Message"
          name="message"
          isRequired
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell us how we can help you..."
          color="success"
          variant="bordered"
          minRows={6}
        />
        <Button
          type="submit"
          color="success"
          size="lg"
          className="w-full font-semibold"
        >
          Send Message
        </Button>
      </form>
    </div>
  );
};

export default ContactForm;

