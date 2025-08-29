import React from 'react';
import { motion } from 'framer-motion';
import { Play, ArrowRight, Sparkles, Palette, TrendingUp, Globe } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
// Dashboard preview image (provided by user)
import dashboardImg from '../../../assets/branding/Untitled design (47).png';

const HeroSection: React.FC = () => {
  const navigate = useNavigate();

  const floatingIcons = [
    { Icon: Palette, delay: 0, position: "top-1/4 left-1/4" },
    { Icon: TrendingUp, delay: 0.5, position: "top-1/3 right-1/3" },
    { Icon: Globe, delay: 1, position: "bottom-1/3 left-1/3" },
    { Icon: Sparkles, delay: 1.5, position: "bottom-1/4 right-1/4" }
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Floating Background Icons */}
      {floatingIcons.map(({ Icon, delay, position }, index) => (
        <motion.div
          key={index}
          className={`absolute ${position} opacity-10`}
          animate={{
            y: [0, -20, 0],
            rotate: [0, 5, -5, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            delay,
            ease: "easeInOut"
          }}
        >
          <Icon className="h-12 w-12 text-violet-600" />
        </motion.div>
      ))}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            className="text-center lg:text-left"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-violet-100 to-emerald-100 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <Sparkles className="h-4 w-4 text-violet-600 mr-2" />
              <span className="text-sm font-medium text-violet-800">
                AI-Powered Art Platform
              </span>
            </motion.div>

            <motion.h1
              className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              Where Art Embraces{' '}
              <span className="gradient-text">Artificial Intelligence</span>
            </motion.h1>

            <motion.p
              className="text-lg text-gray-600 mb-8 max-w-2xl"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              Use AiArtRevolutions to create stunning, personalized websites, get design suggestions, access market insights, and preview your art interactively across all devices.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
            >
              <motion.button
                className="px-8 py-4 bg-gradient-to-r from-violet-800 to-emerald-500 text-white rounded-xl font-semibold flex items-center justify-center group"
                onClick={() => navigate('/contact')}
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 20px 40px rgba(76, 29, 149, 0.3)"
                }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                Start Building
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>

              <motion.button
                className="px-8 py-4 border-2 border-violet-800 text-violet-800 rounded-xl font-semibold flex items-center justify-center group hover:bg-violet-50 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <Play className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                Get Mobile App
              </motion.button>

             
             
            </motion.div>

            {/* Stats */}
            <motion.div
              className="grid grid-cols-3 gap-8 mt-12"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
            >
              {[
                { number: "10K+", label: "Artists" },
                { number: "500+", label: "Templates" },
                { number: "99.9%", label: "Uptime" }
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="text-center"
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1 + index * 0.1, duration: 0.6 }}
                >
                  <div className="text-2xl md:text-3xl font-bold text-violet-800">
                    {stat.number}
                  </div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Content - Interactive Demo */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            {/* Main Dashboard Preview (replaced with user-provided image) */}
            <motion.div
              className="relative bg-white rounded-2xl shadow-2xl p-4 border overflow-hidden flex justify-center"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <img
                src={dashboardImg}
                alt="Dashboard preview"
                className="w-full max-w-[560px] h-auto object-contain rounded-xl block"
                style={{ imageRendering: 'auto' }}
              />
            </motion.div>

            {/* Floating Action Cards */}
            <motion.div
              className="absolute -top-4 -right-4 bg-emerald-500 text-white p-3 rounded-xl shadow-lg"
              animate={{ 
                y: [0, -10, 0],
                rotate: [0, 5, 0] 
              }}
              transition={{ 
                duration: 3, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <Sparkles className="h-5 w-5" />
            </motion.div>

            <motion.div
              className="absolute -bottom-4 -left-4 bg-white border border-gray-200 p-3 rounded-xl shadow-lg"
              animate={{ 
                y: [0, 10, 0],
                rotate: [0, -5, 0] 
              }}
              transition={{ 
                duration: 4, 
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1
              }}
            >
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                <span className="text-xs text-gray-600">AI Active</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;