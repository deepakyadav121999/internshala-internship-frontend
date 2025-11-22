const OurStory = () => {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-800 mb-6">Our Story</h2>
            <p className="text-lg text-gray-600 mb-4">
              Founded with a vision to create positive change, our NGO has been working
              tirelessly to empower communities and make a lasting impact. What started as a
              small initiative has grown into a movement that touches thousands of lives.
            </p>
            <p className="text-lg text-gray-600 mb-4">
              We believe in the power of collective action and sustainable solutions. Every
              project we undertake is designed with the community's needs at its core,
              ensuring that our efforts create meaningful and lasting change.
            </p>
            <p className="text-lg text-gray-600">
              Over the years, we have expanded our reach, diversified our programs, and
              strengthened our partnerships to maximize our impact and serve more communities
              effectively.
            </p>
          </div>
          <div className="bg-green-50 rounded-lg p-8">
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-semibold text-gray-800 mb-2">Our Mission</h3>
                <p className="text-gray-600">
                  To empower communities through education, healthcare, and sustainable
                  development initiatives that create lasting positive change.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-gray-800 mb-2">Our Vision</h3>
                <p className="text-gray-600">
                  A world where every individual has access to opportunities, resources, and
                  support needed to thrive and contribute to their community's growth.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-gray-800 mb-2">Our Values</h3>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>Transparency and Accountability</li>
                  <li>Community-Centered Approach</li>
                  <li>Sustainability and Long-term Impact</li>
                  <li>Collaboration and Partnership</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurStory;

