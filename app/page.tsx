// app/page.tsx
import Header from '@/components/Header';

import HeroSection from '@/components/Herosection';
import FeaturedProperties from '@/components/FeaturedProperties';
// import StatsSection from '@/components/';
import ServicesSection from '@/components/ServiceSection';
// import Testimonials from '@/components/Testimonials';
import CallToAction from '@/components/CallToAction';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
     
      <HeroSection />
      <FeaturedProperties />
      {/* <StatsSection /> */}
      <ServicesSection />
      {/* <Testimonials /> */}
      <CallToAction />
    
    </main>
  );
}