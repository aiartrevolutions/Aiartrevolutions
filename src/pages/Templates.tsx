import React from 'react';
import TemplatesSection from '../components/home/TemplatesSection';

const Templates: React.FC = () => {
  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <TemplatesSection />
      </div>
    </main>
  );
};

export default Templates;
