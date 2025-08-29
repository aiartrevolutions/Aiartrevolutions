import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Documentation: React.FC = () => {
  const navigate = useNavigate();

  return (
    <motion.div className="min-h-screen pt-16 bg-white" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <button onClick={() => navigate(-1)} className="mb-6 inline-flex items-center text-violet-700 hover:underline">
          <ArrowLeft className="h-4 w-4 mr-2" /> Back
        </button>

        <h1 className="text-3xl font-bold text-gray-900 mb-4">Documentation</h1>
        <p className="text-gray-600 mb-8">Developer and user documentation for AiArtRevolutions. Browse API references, SDKs, and integration guides.</p>

        <div className="space-y-6">
          <section className="bg-gray-50 p-6 rounded-xl border">
            <h2 className="font-semibold text-lg mb-2">API Reference</h2>
            <p className="text-sm text-gray-700">Details on endpoints, auth, and usage examples.</p>
          </section>

          <section className="bg-gray-50 p-6 rounded-xl border">
            <h2 className="font-semibold text-lg mb-2">SDKs</h2>
            <p className="text-sm text-gray-700">Client libraries and examples for common platforms.</p>
          </section>
        </div>
      </div>
    </motion.div>
  );
};

export default Documentation;
