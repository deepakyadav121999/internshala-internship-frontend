// Contact page - All components are in @/components/contact/ folder
import ContactHero from '@/components/contact/hero-section';
import ContactInfo from '@/components/contact/contact-info';
import ContactForm from '@/components/contact/contact-form';

const Contact = () => {
  return (
    <div className="min-h-screen bg-white">
      <ContactHero />
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <ContactInfo />
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
