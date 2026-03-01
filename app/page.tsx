import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Highlights from '@/components/Highlights';
import Amenities from '@/components/Amenities';
import FloorPlans from '@/components/FloorPlans';
import Location from '@/components/Location';
import Pricing from '@/components/Pricing';
import LeadCapture from '@/components/LeadCapture';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Highlights />
      <Amenities />
      <FloorPlans />
      <Location />
      <Pricing />
      <LeadCapture />
      <Footer />
    </main>
  );
}
