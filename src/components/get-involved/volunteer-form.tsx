'use client';

import { useState } from 'react';
import { Input, Textarea, Select, SelectItem, Button } from '@heroui/react';

const VolunteerForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    interest: 'volunteer',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your interest! We will contact you soon.');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div id="volunteer-form" className="bg-white rounded-lg shadow-lg p-8 mb-12">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Volunteer Application</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input
            type="text"
            label="Full Name"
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
        </div>
        <Input
          type="tel"
          label="Phone Number"
          name="phone"
          isRequired
          value={formData.phone}
          onChange={handleChange}
          color="success"
          variant="bordered"
        />
        <Select
          label="Area of Interest"
          name="interest"
          isRequired
          selectedKeys={[formData.interest]}
          onSelectionChange={(keys) => {
            const selected = Array.from(keys)[0] as string;
            setFormData({ ...formData, interest: selected });
          }}
          color="success"
          variant="bordered"
        >
          <SelectItem key="volunteer" >General Volunteer</SelectItem>
          <SelectItem key="education">Education Programs</SelectItem>
          <SelectItem key="healthcare">Healthcare Initiatives</SelectItem>
          <SelectItem key="environment" >Environmental Projects</SelectItem>
          <SelectItem key="fundraising" >Fundraising</SelectItem>
          <SelectItem key="other" >Other</SelectItem>
        </Select>
        <Textarea
          label="Tell us about yourself"
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Why do you want to volunteer with us?"
          color="success"
          variant="bordered"
          minRows={4}
        />
        <Button
          type="submit"
          color="success"
          size="lg"
          radius="full"
          className="font-semibold"
        >
          Submit Application
        </Button>
      </form>
    </div>
  );
};

export default VolunteerForm;

