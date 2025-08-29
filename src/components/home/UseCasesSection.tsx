import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, User, Heart, Briefcase, ArrowRight, TrendingUp } from 'lucide-react';
import ArtGalleriesImg from '../../../assets/branding/Art Galleries.png';
import IndependentArtistsImg from '../../../assets/branding/Independent Artists.png';
import ArtCollectorsImg from '../../../assets/branding/Art Collectors.png';
import CreativeAgenciesImg from '../../../assets/branding/Creative Agencies.png';
import FallbackImg from '../../../assets/branding/Untitled design (47).png';

const UseCasesSection: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const navigate = useNavigate();

  const useCases = [
    {
      icon: Building2,
      title: "Art Galleries",
      subtitle: "Professional Exhibition Spaces",
      description: "Create stunning digital galleries with virtual tours, artist spotlights, and exhibition management tools.",
    features: ["Virtual exhibitions", "Artist portfolios", "Event booking", "Collector CRM"],
  image: ArtGalleriesImg,
      gradient: "from-violet-600 to-purple-700",
      stats: { number: "500+", label: "Gallery Partners" }
    },
    {
      icon: User,
      title: "Independent Artists",
      subtitle: "Personal Brand Building",
      description: "Showcase your artwork with AI-optimized portfolios that attract collectors and gallery representation.",
    features: ["Portfolio optimization", "Sales tracking", "Commission requests", "Social integration"],
  image: IndependentArtistsImg,
      gradient: "from-emerald-600 to-teal-700",
      stats: { number: "10K+", label: "Active Artists" }
    },
    {
      icon: Heart,
      title: "Art Collectors",
      subtitle: "Collection Management",
      description: "Organize, track, and display your art collection with market insights and valuation tools.",
    features: ["Collection tracking", "Market analytics", "Investment insights", "Authentication"],
  image: ArtCollectorsImg,
      gradient: "from-amber-600 to-orange-700",
      stats: { number: "2K+", label: "Collections" }
    },
    {
      icon: Briefcase,
      title: "Creative Agencies",
      subtitle: "Client Website Solutions",
      description: "Build client websites faster with AI-assisted design and white-label solutions for art businesses.",
    features: ["White-label platform", "Client management", "Quick deployment", "Custom branding"],
  image: CreativeAgenciesImg,
      gradient: "from-cyan-600 to-blue-700",
      stats: { number: "150+", label: "Agency Partners" }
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

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
  duration: 0.8
      }
    }
  };

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-flex items-center px-4 py-2 rounded-full bg-emerald-100 mb-4"
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <span className="text-sm font-medium text-emerald-800">Who We Serve</span>
          </motion.div>
          
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Perfect for Every{' '}
            <span className="gradient-text">Art Professional</span>
          </h2>
          
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Whether you're a gallery owner, independent artist, collector, or agency, 
            our platform adapts to your specific needs and workflows.
          </p>
        </motion.div>

        {/* Use Cases Grid */}
        <motion.div
          className="grid lg:grid-cols-2 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {useCases.map((useCase, index) => (
            <motion.div
              key={index}
              className="group relative overflow-hidden bg-white rounded-3xl shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-500"
              variants={cardVariants}
              whileHover={{ y: -10 }}
            >
              {/* Background Image with Overlay */}
              <div className="relative h-48 overflow-hidden">
                <motion.img
                  src={useCase.image}
                  alt={useCase.title}
                  loading="lazy"
                  onError={(e) => { (e.currentTarget as HTMLImageElement).src = FallbackImg; }}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className={`absolute inset-0 bg-gradient-to-br ${useCase.gradient} opacity-60`} />
                
                {/* Stat Badge */}
                <motion.div
                  className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl px-3 py-2"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.5 + index * 0.1, duration: 0.6 }}
                >
                  <div className="flex items-center space-x-1 text-white">
                    <TrendingUp className="h-4 w-4" />
                    <span className="font-bold text-sm">{useCase.stats.number}</span>
                  </div>
                  <div className="text-xs text-white/80">{useCase.stats.label}</div>
                </motion.div>

                {/* Icon */}
                <motion.div
                  className="absolute bottom-4 left-4 w-12 h-12 bg-white/20 backdrop-blur-sm border border-white/30 rounded-2xl flex items-center justify-center"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <useCase.icon className="h-6 w-6 text-white" />
                </motion.div>
              </div>

              {/* Content */}
              <div className="p-8">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-1">
                      {useCase.title}
                    </h3>
                    <p className="text-sm text-gray-500 font-medium">
                      {useCase.subtitle}
                    </p>
                  </div>
                  <motion.div
                    className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    whileHover={{ x: 5 }}
                  >
                    <ArrowRight className="h-5 w-5 text-gray-400" />
                  </motion.div>
                </div>

                <p className="text-gray-600 mb-6 leading-relaxed">
                  {useCase.description}
                </p>

                {/* Features List */}
                <div className="grid grid-cols-2 gap-3">
                  {useCase.features.map((feature, featureIndex) => (
                    <motion.div
                      key={featureIndex}
                      className="flex items-center space-x-2"
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ 
                        delay: 0.8 + index * 0.1 + featureIndex * 0.05, 
                        duration: 0.6 
                      }}
                    >
                      <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
                      <span className="text-sm text-gray-600 font-medium">
                        {feature}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Hover Effect Overlay */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-t from-transparent to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <p className="text-gray-600 mb-6">
            Ready to transform your art business?
          </p>
          <motion.button
            className="px-8 py-4 bg-gradient-to-r from-violet-800 to-emerald-500 text-white rounded-xl font-semibold inline-flex items-center group"
            onClick={() => navigate('/features')}
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 20px 40px rgba(76, 29, 149, 0.3)"
            }}
            whileTap={{ scale: 0.95 }}
          >
            Explore Your Use Case
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default UseCasesSection;