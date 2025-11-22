const MissionSection = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Mission</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We are dedicated to creating positive change in communities through education,
            healthcare, environmental conservation, and social welfare programs.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6 rounded-lg bg-green-50">
            <div className="text-5xl mb-4">🎓</div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-3">Education</h3>
            <p className="text-gray-600">
              Providing quality education and learning opportunities for underprivileged
              children and youth.
            </p>
          </div>
          <div className="text-center p-6 rounded-lg bg-green-50">
            <div className="text-5xl mb-4">🏥</div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-3">Healthcare</h3>
            <p className="text-gray-600">
              Ensuring access to healthcare services and promoting wellness in rural and
              urban communities.
            </p>
          </div>
          <div className="text-center p-6 rounded-lg bg-green-50">
            <div className="text-5xl mb-4">🌱</div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-3">Environment</h3>
            <p className="text-gray-600">
              Protecting our planet through sustainable practices and environmental
              conservation initiatives.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionSection;

