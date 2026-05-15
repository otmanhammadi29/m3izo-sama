import { HeroFrames } from '@/components/HeroFrames';
import { Marquee } from '@/components/Marquee';
import { MenuIntro } from '@/components/MenuIntro';
import { BestFood } from '@/components/BestFood';
import { BestDrinks } from '@/components/BestDrinks';
import { BestCoffee } from '@/components/BestCoffee';
import { Atmosphere } from '@/components/Atmosphere';
import { MapSection } from '@/components/MapSection';
import { CTA } from '@/components/CTA';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <main className="w-full flex flex-col relative">
      <HeroFrames />
      <Marquee reverse={false} />
      <MenuIntro />
      <BestFood />
      <Marquee reverse={true} />
      <BestDrinks />
      <BestCoffee />
      <Atmosphere />
      <MapSection />
      <CTA />
      <Footer />
    </main>
  );
}
