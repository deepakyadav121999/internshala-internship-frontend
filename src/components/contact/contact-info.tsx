const ContactInfo = () => {
  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Get in Touch</h2>
      <p className="text-lg text-gray-600 mb-8">
        Whether you have questions about our programs, want to volunteer, or are
        interested in partnerships, we're here to help.
      </p>

      <div className="space-y-6">
        <div className="flex items-start space-x-4">
          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <span className="text-2xl">📍</span>
          </div>
          <div>
            <h3 className="font-semibold text-gray-800 mb-1">Address</h3>
            <p className="text-gray-600">
              123 NGO Street, Community Area<br />
              City, State 123456<br />
              Country
            </p>
          </div>
        </div>

        <div className="flex items-start space-x-4">
          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <span className="text-2xl">📧</span>
          </div>
          <div>
            <h3 className="font-semibold text-gray-800 mb-1">Email</h3>
            <p className="text-gray-600">
              info@ngofoundation.org<br />
              contact@ngofoundation.org
            </p>
          </div>
        </div>

        <div className="flex items-start space-x-4">
          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <span className="text-2xl">📞</span>
          </div>
          <div>
            <h3 className="font-semibold text-gray-800 mb-1">Phone</h3>
            <p className="text-gray-600">
              +91 123 456 7890<br />
              +91 987 654 3210
            </p>
          </div>
        </div>

        <div className="flex items-start space-x-4">
          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <span className="text-2xl">🕒</span>
          </div>
          <div>
            <h3 className="font-semibold text-gray-800 mb-1">Office Hours</h3>
            <p className="text-gray-600">
              Monday - Friday: 9:00 AM - 6:00 PM<br />
              Saturday: 10:00 AM - 4:00 PM<br />
              Sunday: Closed
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactInfo;

