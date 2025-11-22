"use client"

import Link from 'next/link';
import { Button } from '@heroui/react';

const CTASection = () => {
  return (
    <section className="py-16 bg-green-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-bold mb-4">Join Us in Making a Difference</h2>
        <p className="text-xl mb-8 text-green-100">
          Your support can help us reach more communities and create lasting change.
        </p>
        <Button
          as={Link}
          href="/get-involved"
          size="lg"
          radius="full"
          className="bg-white text-green-600 font-semibold hover:bg-green-50"
        >
          Get Involved Today
        </Button>
      </div>
    </section>
  );
};

export default CTASection;

