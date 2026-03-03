import Hero from '@/components/Hero';
import Services from '@/components/Services';
import AboutUs from '@/components/AboutUs';
import ConciergeForm from '@/components/ConciergeForm';
import Location from '@/components/Location';
import Reviews from '@/components/Reviews';

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <AboutUs />
      <Reviews />
      <ConciergeForm />
      <Location />
    </>
  );
}
