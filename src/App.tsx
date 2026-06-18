import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { BrandWatermark } from '@/components/BrandWatermark';
import { HeroSection } from '@/sections/HeroSection';
import { BgVsImgSection } from '@/sections/BgVsImgSection';
import { BgImageSection } from '@/sections/BgImageSection';
import { BgRepeatSection } from '@/sections/BgRepeatSection';
import { BgSizeSection } from '@/sections/BgSizeSection';
import { BgPositionSection } from '@/sections/BgPositionSection';
import { BgAttachmentSection } from '@/sections/BgAttachmentSection';
import { LinearGradientSection } from '@/sections/LinearGradientSection';
import { RadialGradientSection } from '@/sections/RadialGradientSection';
import { ConicGradientSection } from '@/sections/ConicGradientSection';
import { GradientGuideSection } from '@/sections/GradientGuideSection';
import { NetflixSection } from '@/sections/NetflixSection';

function App() {
  return (
    <div className="min-h-screen" style={{ background: 'var(--bg-primary)' }}>
      <Navigation />
      <BrandWatermark />
      <main>
        <HeroSection />
        <BgVsImgSection />
        <BgImageSection />
        <BgRepeatSection />
        <BgSizeSection />
        <BgPositionSection />
        <BgAttachmentSection />
        <LinearGradientSection />
        <RadialGradientSection />
        <ConicGradientSection />
        <GradientGuideSection />
        <NetflixSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
