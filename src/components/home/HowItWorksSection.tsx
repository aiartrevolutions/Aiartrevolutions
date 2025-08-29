import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Upload, Wand2, Eye, Rocket, ArrowRight } from 'lucide-react';

const HowItWorksSection: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  const steps = [
    {
      icon: Upload,
      title: "Select a Template",
      description: "Choose from our curated collection of art-focused templates designed for galleries, artists, and collectors.",
      color: "violet"
    },
    {
      icon: Wand2,
      title: "Input Your Details",
      description: "Add your art collection, portfolio details, and preferences. Our AI analyzes your content for optimal presentation.",
      color: "emerald"
    },
    {
      icon: Eye,
      title: "Refine with AI",
      description: "Let our system suggest layouts, color schemes, and content improvements designed for your artwork.",
      color: "amber"
    },
    {
      icon: Rocket,
      title: "Preview & Publish",
      description: "See your website come to life in real-time. Make final adjustments and publish with one click.",
      color: "cyan"
    }
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const stepVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const getColorClasses = (color: string) => {
    const colorMap: { [key: string]: { bg: string; text: string; border: string } } = {
      violet: { bg: "bg-violet-100", text: "text-violet-600", border: "border-violet-200" },
      emerald: { bg: "bg-emerald-100", text: "text-emerald-600", border: "border-emerald-200" },
      amber: { bg: "bg-amber-100", text: "text-amber-600", border: "border-amber-200" },
      cyan: { bg: "bg-cyan-100", text: "text-cyan-600", border: "border-cyan-200" }
    };
    return colorMap[color] || colorMap.violet;
  };

  return (
    <section ref={ref} className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-flex items-center px-4 py-2 rounded-full bg-violet-100 mb-4"
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <span className="text-sm font-medium text-violet-800">How It Works</span>
          </motion.div>
          
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Showcase Your Art with the{' '}
            <span className="gradient-text">Digital Masterpiece</span>
          </h2>
          
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            From portfolio to gallery, showcase your art online with AI-guided design, real-time previews, and instant publishing, all in four steps.
          </p>
        </motion.div>

        {/* Steps */}
        <motion.div
          className="relative"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {/* Connection Lines */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-violet-200 via-emerald-200 to-violet-200 transform -translate-y-1/2 z-0" />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, index) => {
              const colors = getColorClasses(step.color);
              
              return (
                <motion.div
                  key={index}
                  className="relative"
                  variants={stepVariants}
                >
                  {/* Step Card */}
                  <motion.div
                    className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 h-full"
                    whileHover={{ 
                      y: -10,
                      boxShadow: "0 25px 50px rgba(0, 0, 0, 0.1)"
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  >
                    {/* Step Number */}
                    <motion.div
                      className="absolute -top-4 left-8 w-8 h-8 bg-gradient-to-r from-violet-600 to-emerald-500 text-white rounded-full flex items-center justify-center font-bold text-sm"
                      initial={{ scale: 0 }}
                      animate={isInView ? { scale: 1 } : {}}
                      transition={{ delay: 0.5 + index * 0.1, duration: 0.6 }}
                    >
                      {index + 1}
                    </motion.div>

                    {/* Icon */}
                    <motion.div
                      className={`w-16 h-16 ${colors.bg} ${colors.border} border-2 rounded-2xl flex items-center justify-center mb-6 mx-auto`}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <step.icon className={`h-8 w-8 ${colors.text}`} />
                    </motion.div>

                    {/* Content */}
                    <div className="text-center">
                      <h3 className="text-xl font-bold text-gray-900 mb-4">
                        {step.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {step.description}
                      </p>
                    </div>

                    {/* Arrow (for larger screens) */}
                    {index < steps.length - 1 && (
                      <motion.div
                        className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2"
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 1 + index * 0.1, duration: 0.6 }}
                      >
                        <ArrowRight className="h-6 w-6 text-gray-400" />
                      </motion.div>
                    )}
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorksSection;