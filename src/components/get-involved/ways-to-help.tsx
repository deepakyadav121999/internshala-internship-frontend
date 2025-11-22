"use client"
import Link from 'next/link';
import { Card, CardBody, Button } from '@heroui/react';

const WaysToHelp = () => {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <Card className="bg-green-50">
            <CardBody className="text-center p-8">
              <div className="text-5xl mb-4">🤝</div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">Volunteer</h3>
              <p className="text-gray-600 mb-6">
                Join our team of dedicated volunteers and contribute your time and skills to our
                programs.
              </p>
              <Button
                as={Link}
                href="#volunteer-form"
                color="success"
                radius="full"
                className="font-semibold"
              >
                Become a Volunteer
              </Button>
            </CardBody>
          </Card>

          <Card className="bg-green-50">
            <CardBody className="text-center p-8">
              <div className="text-5xl mb-4">💰</div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">Donate</h3>
              <p className="text-gray-600 mb-6">
                Your financial contribution helps us reach more communities and create lasting
                impact.
              </p>
              <Button
                as={Link}
                href="#donate"
                color="success"
                radius="full"
                className="font-semibold"
              >
                Donate Now
              </Button>
            </CardBody>
          </Card>

          <Card className="bg-green-50">
            <CardBody className="text-center p-8">
              <div className="text-5xl mb-4">🤝</div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">Partner</h3>
              <p className="text-gray-600 mb-6">
                Partner with us to amplify our impact and create meaningful change together.
              </p>
              <Button
                as={Link}
                href="#partner-form"
                color="success"
                radius="full"
                className="font-semibold"
              >
                Partner With Us
              </Button>
            </CardBody>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default WaysToHelp;

