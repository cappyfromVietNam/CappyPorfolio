import { Navbar } from './components/Navbar.tsx';
import { Hero } from './components/Hero.tsx';
import { About } from './components/About.tsx';
import { Services } from './components/Services.tsx';
import { ProjectsStore } from './components/ProjectsStore.tsx';
import { PricingCalculator } from './components/PricingCalculator.tsx';
import { WhyChooseUs } from './components/WhyChooseUs.tsx';
import { ContactFooter } from './components/ContactFooter.tsx';
import { CursorSpotlight } from './components/CursorSpotlight.tsx';
import { useSmoothScroll } from './hooks/useSmoothScroll.ts';

export default function App() {
  useSmoothScroll();

  return (
    <div className="min-h-screen bg-[var(--color-obsidian)] text-[var(--color-birch)]">
      <CursorSpotlight />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[var(--color-birch)] focus:px-4 focus:py-2 focus:text-[14px] focus:font-medium focus:text-[var(--color-obsidian)]"
      >
        Bỏ qua điều hướng đến nội dung chính
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <About />
        <Services />
        <ProjectsStore />
        <PricingCalculator />
        <WhyChooseUs />
      </main>

      <ContactFooter />
    </div>
  );
}
