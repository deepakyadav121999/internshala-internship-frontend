// Get Involved page - All components are in @/components/get-involved/ folder
import GetInvolvedHero from '@/components/get-involved/hero-section';
import WaysToHelp from '@/components/get-involved/ways-to-help';
import DonationPhotos from '@/components/get-involved/donation-photos';
import VolunteerForm from '@/components/get-involved/volunteer-form';
import DonationSection from '@/components/get-involved/donation-section';

const GetInvolved = () => {
  return (
    <div className="min-h-screen bg-white">
      <GetInvolvedHero />
      <WaysToHelp />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <VolunteerForm />
        <DonationSection />
      </div>
      <DonationPhotos />
    </div>
  );
};

export default GetInvolved;
