"use client"
import Link from 'next/link';
import { Card, CardBody, CardFooter, Button } from '@heroui/react';

const RecentProjects = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800">Recent Projects</h2>
          <Link
            href="/projects"
            className="text-green-600 hover:text-green-700 font-semibold"
          >
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3].map((item) => (
            <Card key={item} shadow="lg" className="hover:shadow-xl transition-shadow duration-200">
              <div className="h-48 bg-gradient-to-br from-green-400 to-green-600"></div>
              <CardBody>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  Project Title {item}
                </h3>
                <p className="text-gray-600 mb-4">
                  Brief description of the project and its impact on the community.
                </p>
              </CardBody>
              <CardFooter>
                <Button
                  as={Link}
                  href="/projects"
                  variant="light"
                  color="success"
                  className="font-medium"
                >
                  Learn More →
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecentProjects;

