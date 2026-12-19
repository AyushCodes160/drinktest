import { MotionConfig } from 'framer-motion';
import { Analytics } from '@vercel/analytics/react';
import Navbar from './components/Navbar';
import ScrollProgress from './components/ScrollProgress';
import StoryLayer from './components/StoryLayer';
import Hero from './components/Hero';
import Nutrition from './components/Nutrition';
import Ingredients from './components/Ingredients';
import Reviews from './components/Reviews';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import { SHOW_REVIEWS } from './config';
import useSmoothScroll from './hooks/useSmoothScroll';
import useStartAtTop from './hooks/useStartAtTop';

export default function App() {
  useStartAtTop(); // before Lenis reads the starting scroll position
  useSmoothScroll();

  return (
    // "user" respects the OS reduced-motion setting for every Framer Motion animation.
    <MotionConfig reducedMotion="user">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-[10px] focus:bg-accent focus:px-4 focus:py-2 focus:text-paper">
        Skip to content
      </a>
      <StoryLayer />
      <ScrollProgress />
      <Navbar />
      <main id="main" className="relative z-10">
        <div id="top" />
        <Hero />
        <Nutrition />
        <Ingredients />
        {SHOW_REVIEWS && <Reviews />}
        <FinalCTA />
      </main>
      <Footer />
      <Analytics />
    </MotionConfig>
  );
}
