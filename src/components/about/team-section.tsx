const TeamSection = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">Our Team</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map((member) => (
            <div key={member} className="bg-white rounded-lg shadow-md p-6 text-center">
              <div className="w-32 h-32 bg-gradient-to-br from-green-400 to-green-600 rounded-full mx-auto mb-4"></div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Team Member {member}</h3>
              <p className="text-green-600 font-medium mb-2">Position Title</p>
              <p className="text-gray-600 text-sm">
                Brief bio about the team member and their contribution to the organization.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamSection;

