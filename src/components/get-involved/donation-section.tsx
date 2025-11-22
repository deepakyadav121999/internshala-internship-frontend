'use client';

import { Button, Input } from '@heroui/react';

const DonationSection = () => {
  return (
    <div id="donate" className="bg-gradient-to-r from-green-600 to-green-800 rounded-lg p-8 text-white mb-12">
      <h2 className="text-3xl font-bold mb-4">Make a Donation</h2>
      <p className="text-lg mb-6 text-green-100">
        Your contribution helps us continue our work and reach more communities in need.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {[500, 1000, 2500, 5000].map((amount) => (
          <Button
            key={amount}
            variant="flat"
            className="bg-white text-green-600 font-semibold hover:bg-green-50"
          >
            ₹{amount}
          </Button>
        ))}
      </div>
      <div className="flex flex-col sm:flex-row gap-4">
        <Input
          type="number"
          placeholder="Enter custom amount"
          variant="flat"
          className="flex-1"
          classNames={{
            input: "text-gray-800",
            inputWrapper: "bg-white"
          }}
        />
        <Button
          variant="flat"
          className="bg-white text-green-600 font-semibold hover:bg-green-50"
        >
          Donate Now
        </Button>
      </div>
    </div>
  );
};

export default DonationSection;

