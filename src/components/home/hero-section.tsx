"use client"

import Link from 'next/link';
import { Button } from '@heroui/react';

const HeroSection = () => {
  return (
    <section className="bg-gradient-to-r from-green-600 to-green-800 text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Making a Difference, One Step at a Time
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-green-100">
            Empowering communities through sustainable initiatives and collaborative efforts
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              as={Link}
              href="/get-involved"
              size="lg"
              radius="full"
              className="bg-white text-green-600 font-semibold hover:bg-green-50"
            >
              Get Involved
            </Button>
            <Button
              as={Link}
              href="/about"
              size="lg"
              radius="full"
              variant="bordered"
              className="border-2 border-white text-white font-semibold hover:bg-white hover:text-green-600"
            >
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

