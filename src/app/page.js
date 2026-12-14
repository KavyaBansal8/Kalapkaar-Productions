'use client';
import { useRef, useEffect } from 'react';
import HomeSection from '../components/HomeSection';
import TestimonialsSection from '../components/TestimonialsSection';
import FAQSection from '../components/FAQSection';
import Footer from '../components/Footer';

export default function Home({ setIsFullScreen }) {
  const homeSectionRef = useRef(null);
  const testimonialsSectionRef = useRef(null);
  const faqSectionRef = useRef(null);
  const footerRef = useRef(null);
  
  useEffect(() => {
    window.sectionRefs = {
      home: homeSectionRef,
      testimonials: testimonialsSectionRef,
      faq: faqSectionRef,
      footer: footerRef,
    };

    // If the navbar sent us here from another page, scroll to the target section
    const target = sessionStorage.getItem('kalapkaar-scroll-to');
    if (target) {
      sessionStorage.removeItem('kalapkaar-scroll-to');
      const refs = {
        home: homeSectionRef,
        testimonials: testimonialsSectionRef,
        faq: faqSectionRef,
        footer: footerRef,
      };
      requestAnimationFrame(() => {
        if (target === 'footer') {
          window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' });
        } else {
          refs[target]?.current?.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }
  }, []);
  
  return (
    <main className="relative w-full">
      <section ref={homeSectionRef} id="home" className="min-h-screen w-full">
        <HomeSection setIsFullScreen={setIsFullScreen} />
      </section>

      <section ref={testimonialsSectionRef} id="testimonials" className="min-h-screen w-full">
        <TestimonialsSection />
      </section>

      <section ref={faqSectionRef} id="faq" className="min-h-screen w-full">
        <FAQSection />
      </section>

      <section ref={footerRef} id="footer" className="w-full">
        <Footer />
      </section>
    </main>
  );
}
