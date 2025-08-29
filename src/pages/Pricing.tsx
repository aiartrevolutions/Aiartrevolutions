import React from 'react';
import PricingSection from '../components/home/PricingSection';

const Pricing: React.FC = () => {
  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <PricingSection />
      </div>
    </main>
  );
};

export default Pricing;
