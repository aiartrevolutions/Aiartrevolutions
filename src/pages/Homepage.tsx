import React, { useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import HeroSection from '../components/home/HeroSection';
import HowItWorksSection from '../components/home/HowItWorksSection';
import UseCasesSection from '../components/home/UseCasesSection';
import TemplatesSection from '../components/home/TemplatesSection';
import PricingSection from '../components/home/PricingSection';
import TestimonialSection from '../components/home/TestimonialSection';

const Homepage: React.FC = () => {
  const { scrollYProgress } = useScroll();
  useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  useEffect(() => {
    // Load Tawk.to chat widget
    const loadTawkTo = () => {
      try {
        // Check if already loaded
        if ((window as any).Tawk_API) {
          console.log('Tawk.to already loaded');
          return;
        }
        
        console.log('Loading Tawk.to chat widget...');
        
        // Initialize Tawk_API
        (window as any).Tawk_API = (window as any).Tawk_API || {};
        (window as any).Tawk_LoadStart = new Date();
        
        // Create script element
        const script = document.createElement('script');
        script.async = true;
        script.src = 'https://embed.tawk.to/68ad3941a4fc79192a7d0f80/1j3iafb25';
        script.charset = 'UTF-8';
        script.setAttribute('crossorigin', '*');
        
        script.onload = () => {
          console.log('Tawk.to script loaded successfully');
        };
        
        script.onerror = (error) => {
          console.error('Failed to load Tawk.to script:', error);
        };
        
        // Append to head
        document.head.appendChild(script);
        
      } catch (error) {
        console.error('Error loading Tawk.to:', error);
      }
    };

    // Load with a small delay to ensure DOM is ready
    const timer = setTimeout(loadTawkTo, 3000);
    
    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen"
    >
      {/* Background Elements */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-50 via-white to-emerald-50" />
        <motion.div
          className="absolute top-1/4 right-1/4 w-64 h-64 bg-violet-200/30 rounded-full blur-3xl"
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360] 
          }}
          transition={{ 
            duration: 20, 
            repeat: Infinity,
            ease: "linear" 
          }}
        />
        <motion.div
          className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-emerald-200/30 rounded-full blur-3xl"
          animate={{ 
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0] 
          }}
          transition={{ 
            duration: 25, 
            repeat: Infinity,
            ease: "linear" 
          }}
        />
      </div>

      {/* Page Sections */}
      <HeroSection />
      <HowItWorksSection />
      <UseCasesSection />
      <TemplatesSection />
  <TestimonialSection />
      <PricingSection />
    </motion.div>
  );
};

export default Homepage;