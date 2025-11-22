import Link from 'next/link';

const ProjectsCTA = () => {
  return (
    <section className="py-16 bg-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">Want to Support Our Projects?</h2>
        <p className="text-xl text-gray-600 mb-8">
          Your contribution can help us expand our reach and create more impact
        </p>
        <Link
          href="/get-involved"
          className="bg-green-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-green-700 transition-colors duration-200 inline-block"
        >
          Get Involved
        </Link>
      </div>
    </section>
  );
};

export default ProjectsCTA;

