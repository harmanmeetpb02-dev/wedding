import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from './sections/Hero';
import Trust from './sections/Trust';
import Services from './sections/Services';
import Featured from './sections/Featured';
import LoveStories from './sections/LoveStories';
import Timeline from './sections/Timeline';
import Destinations from './sections/Destinations';
import Portfolio from './sections/Portfolio';
import About from './sections/About';
import Blog from './sections/Blog';
import FAQ from './sections/FAQ';
import Contact from './sections/Contact';

export default function Home() {
  const location = useLocation();

  useEffect(() => {
    if (location.state && location.state.scrollTo) {
      const element = document.getElementById(location.state.scrollTo);
      if (element) {
        // Delay slightly to ensure component has mounted and rendered
        const timer = setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 200);
        return () => clearTimeout(timer);
      }
    }
  }, [location]);

  return (
    <div>
      <Hero />
      <Trust />
      <Services />
      <Featured />
      <LoveStories />
      <Timeline />
      <Destinations />
      <Portfolio />
      <About />
      <Blog />
      <FAQ />
      <Contact />
    </div>
  );
}
