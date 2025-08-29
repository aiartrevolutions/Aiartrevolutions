import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Faq: React.FC = () => {
  const navigate = useNavigate();

  return (
    <motion.div className="min-h-screen pt-16 bg-white" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <button onClick={() => navigate(-1)} className="mb-6 inline-flex items-center text-violet-700 hover:underline">
          <ArrowLeft className="h-4 w-4 mr-2" /> Back
        </button>

        <h1 className="text-3xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h1>
        <p className="text-gray-600 mb-8">Answers to common questions about AiArtRevolutions, billing, and features.</p>

        <div className="space-y-6">
          <details className="bg-gray-50 p-6 rounded-xl border">
            <summary className="font-semibold cursor-pointer">How do I start my free trial?</summary>
            <p className="text-sm text-gray-700 mt-2">Sign up with an email, choose a plan, and start customizing a template.</p>
          </details>

          <details className="bg-gray-50 p-6 rounded-xl border">
            <summary className="font-semibold cursor-pointer">Can I migrate my existing site?</summary>
            <p className="text-sm text-gray-700 mt-2">Yes — we provide tools and professional services for site migration.</p>
          </details>
        </div>
      </div>
    </motion.div>
  );
};

export default Faq;
