import React, { useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef } from 'react';
import { Eye, Download, Star, ArrowRight, Palette, Layout, Smartphone } from 'lucide-react';
import ModernGalleryImg from '../../../assets/branding/Modern Gallery.png';
import ArtistPortfolioImg from '../../../assets/branding/Artist Portfolio.png';
import CollectionCuratorImg from '../../../assets/branding/Collection Curator.png';
import ContemporarySpaceImg from '../../../assets/branding/Contemporary Space.png';
import CreativeStudioImg from '../../../assets/branding/Creative Studio.png';

const TemplatesSection: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [hoveredTemplate, setHoveredTemplate] = useState<number | null>(null);

  const categories = [
    { id: 'all', name: 'All Templates', icon: Layout },
    { id: 'gallery', name: 'Galleries', icon: Palette },
    { id: 'artist', name: 'Artists', icon: Star },
    { id: 'collector', name: 'Collectors', icon: Eye }
  ];

  const templates = [
    {
      id: 1,
      name: "Modern Gallery",
      category: "gallery",
      image: ModernGalleryImg,
      description: "Clean, minimal design perfect for contemporary art exhibitions",
      features: ["Virtual tours", "Artist profiles", "Event calendar"],
      rating: 4.9,
      downloads: "2.3K",
      gradient: "from-violet-500 to-purple-600"
    },
    {
      id: 2,
      name: "Artist Portfolio",
      category: "artist",
      image: ArtistPortfolioImg,
      description: "Showcase your artwork with stunning visual presentations",
      features: ["Portfolio grid", "Commission form", "Social integration"],
      rating: 4.8,
      downloads: "5.1K",
      gradient: "from-emerald-500 to-teal-600"
    },
    {
      id: 3,
      name: "Collection Curator",
      category: "collector",
      image: CollectionCuratorImg,
      description: "Elegant display for private art collections and investments",
      features: ["Collection tracker", "Market insights", "Valuation tools"],
      rating: 4.7,
      downloads: "1.8K",
      gradient: "from-amber-500 to-orange-600"
    },
    {
      id: 4,
      name: "Contemporary Space",
      category: "gallery",
      image: ContemporarySpaceImg,
      description: "Bold design for cutting-edge contemporary art spaces",
      features: ["Interactive displays", "Artist interviews", "Exhibition archive"],
      rating: 4.9,
      downloads: "3.2K",
      gradient: "from-cyan-500 to-blue-600"
    },
    {
      id: 5,
      name: "Creative Studio",
      category: "artist",
      image: CreativeStudioImg,
      description: "Perfect for artists wanting to show their creative process",
      features: ["Process documentation", "Behind the scenes", "Studio tours"],
      rating: 4.8,
      downloads: "4.5K",
      gradient: "from-pink-500 to-rose-600"
    },
    {
      id: 6,
      name: "Investment Tracker",
      category: "collector",
      image: "https://images.pexels.com/photos/1109543/pexels-photo-1109543.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop",
      description: "Advanced tools for serious art investors and collectors",
      features: ["ROI tracking", "Market analysis", "Authentication records"],
      rating: 4.6,
      downloads: "1.5K",
      gradient: "from-indigo-500 to-purple-600"
    }
  ];

  const filteredTemplates = selectedCategory === 'all' 
    ? templates 
    : templates.filter(template => template.category === selectedCategory);

  return (
    <section ref={ref} className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-flex items-center px-4 py-2 rounded-full bg-amber-100 mb-4"
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <span className="text-sm font-medium text-amber-800">Templates & Demo</span>
          </motion.div>
          
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Choose Your Ultimate{' '}
            <span className="gradient-text">Starting Point</span>
          </h2>
          
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Explore our professionally designed templates, customize layouts, colors, and content to fit your unique style, and launch your art website in just minutes.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          {categories.map((category, index) => (
            <motion.button
              key={category.id}
              className={`flex items-center space-x-2 px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category.id
                  ? 'bg-violet-800 text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:bg-violet-50 hover:text-violet-800 shadow-sm border border-gray-200'
              }`}
              onClick={() => setSelectedCategory(category.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, scale: 0 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.6 + index * 0.1, duration: 0.6 }}
            >
              <category.icon className="h-4 w-4" />
              <span>{category.name}</span>
            </motion.button>
          ))}
        </motion.div>

        {/* Templates Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            {filteredTemplates.map((template, index) => (
              <motion.div
                key={template.id}
                className="group relative bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-500"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -10 }}
                onHoverStart={() => setHoveredTemplate(template.id)}
                onHoverEnd={() => setHoveredTemplate(null)}
              >
                {/* Template Preview */}
                <div className="relative h-48 overflow-hidden">
                  <motion.img
                    src={template.image}
                    alt={template.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-br ${template.gradient} opacity-60`} />
                  
                  {/* Hover Actions */}
                  <AnimatePresence>
                    {hoveredTemplate === template.id && (
                      <motion.div
                        className="absolute inset-0 bg-black/40 flex items-center justify-center space-x-4"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <motion.button
                          className="p-3 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full text-white hover:bg-white/30 transition-colors"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          initial={{ scale: 0, rotate: -180 }}
                          animate={{ scale: 1, rotate: 0 }}
                          transition={{ delay: 0.1, duration: 0.4 }}
                        >
                          <Eye className="h-5 w-5" />
                        </motion.button>
                        
                        <motion.button
                          className="p-3 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full text-white hover:bg-white/30 transition-colors"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          initial={{ scale: 0, rotate: 180 }}
                          animate={{ scale: 1, rotate: 0 }}
                          transition={{ delay: 0.2, duration: 0.4 }}
                        >
                          <Download className="h-5 w-5" />
                        </motion.button>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Rating Badge */}
                  <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm border border-white/30 rounded-xl px-3 py-1">
                    <div className="flex items-center space-x-1 text-white">
                      <Star className="h-3 w-3 fill-current" />
                      <span className="text-xs font-medium">{template.rating}</span>
                    </div>
                  </div>

                  {/* Device Compatibility Icons */}
                  <div className="absolute bottom-4 left-4 flex space-x-2">
                    <div className="w-8 h-8 bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg flex items-center justify-center">
                      <Smartphone className="h-4 w-4 text-white" />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-violet-800 transition-colors">
                      {template.name}
                    </h3>
                    <div className="text-sm text-gray-500">
                      {template.downloads} downloads
                    </div>
                  </div>

                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                    {template.description}
                  </p>

                  {/* Features */}
                  <div className="space-y-2 mb-6">
                    {template.features.map((feature, featureIndex) => (
                      <motion.div
                        key={featureIndex}
                        className="flex items-center space-x-2"
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ 
                          delay: 0.8 + index * 0.1 + featureIndex * 0.05, 
                          duration: 0.4 
                        }}
                      >
                        <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
                        <span className="text-xs text-gray-600">{feature}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* Action Button */}
                 
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <p className="text-gray-600 mb-6">
            Can't find the perfect template? Our AI will create one for you.
          </p>
          <motion.button
            className="px-8 py-4 bg-gradient-to-r from-violet-800 to-emerald-500 text-white rounded-xl font-semibold inline-flex items-center group"
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 20px 40px rgba(76, 29, 149, 0.3)"
            }}
            whileTap={{ scale: 0.95 }}
          >
            Launch Your Template Now
            <motion.div
              className="ml-2 w-2 h-2 bg-white rounded-full"
              animate={{ scale: [1, 1.5, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default TemplatesSection;