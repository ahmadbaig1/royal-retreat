import Navbar from '@/components/Navbar';
import StickyLogo from '@/components/StickyLogo';
import Hero from '@/components/Hero';
import LogoCarousel from '@/components/LogoCarousel';
import MeetSection from '@/components/MeetSection';
import FeaturesSection from '@/components/FeaturesSection';
import GallerySection from '@/components/GallerySection';
import FloorPlansSection from '@/components/FloorPlansSection';
import SkyGardenSection from '@/components/SkyGardenSection';
import CtaSection from '@/components/CtaSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main style={{ background: '#09100f', minHeight: '100vh' }}>
      <Navbar />
      <StickyLogo />
      <Hero />
      <LogoCarousel />
      <MeetSection />
      <FeaturesSection />
      <GallerySection />
      <SkyGardenSection />
      <FloorPlansSection />
      <CtaSection />
      <TestimonialsSection />
      <Footer />
    </main>
  );
}
