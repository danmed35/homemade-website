import { useEffect } from 'react';
import Header from './Header';
import Hero from './Hero';
import WhyChoose from './WhyChoose';
import HowItWorks from './HowItWorks';
import ForSellers from './ForSellers';
import ForRiders from './ForRiders';
import Testimonials from './Testimonials';
import DownloadCTA from './DownloadCTA';
import Footer from './Footer';
import './Landing.css';

export default function Landing() {
  // Scroll-triggered animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    const elements = document.querySelectorAll('.animate-on-scroll');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <main className="hm-landing">
      <Header />
      <Hero />
      <WhyChoose />
      <HowItWorks />
      <ForSellers />
      <ForRiders />
      <Testimonials />
      <DownloadCTA />
      <Footer />
    </main>
  );
}
