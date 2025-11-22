const ImpactStats = () => {
  return (
    <section className="py-16 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">Our Impact</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-5xl font-bold text-green-600 mb-2">10K+</div>
            <div className="text-gray-600 font-medium">Lives Impacted</div>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold text-green-600 mb-2">50+</div>
            <div className="text-gray-600 font-medium">Projects Completed</div>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold text-green-600 mb-2">200+</div>
            <div className="text-gray-600 font-medium">Volunteers</div>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold text-green-600 mb-2">15+</div>
            <div className="text-gray-600 font-medium">Years of Service</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImpactStats;

