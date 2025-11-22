const MilestonesSection = () => {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">Our Journey</h2>
        <div className="space-y-8">
          {[
            { year: '2009', title: 'Foundation Established', description: 'Our organization was founded with a vision to create positive change.' },
            { year: '2012', title: 'First Major Project', description: 'Launched our first large-scale community development project.' },
            { year: '2015', title: 'National Recognition', description: 'Received recognition for outstanding community service.' },
            { year: '2018', title: 'Expansion', description: 'Expanded operations to serve multiple communities across regions.' },
            { year: '2024', title: 'Current Impact', description: 'Reached over 10,000 lives through various programs and initiatives.' },
          ].map((milestone, index) => (
            <div key={index} className="flex items-start space-x-6">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                  {milestone.year}
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-semibold text-gray-800 mb-2">{milestone.title}</h3>
                <p className="text-gray-600">{milestone.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MilestonesSection;

