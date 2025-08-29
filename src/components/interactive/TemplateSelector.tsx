import React, { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { 
  Palette, 
  Layout, 
  Eye, 
  Star,
  Search,
  Wand2
} from 'lucide-react';
import ModernGalleryImg from '../../../assets/branding/Modern Gallery.png';
import ArtistPortfolioImg from '../../../assets/branding/Artist Portfolio.png';
import CollectionCuratorImg from '../../../assets/branding/Collection Curator.png';
import ContemporarySpaceImg from '../../../assets/branding/Contemporary Space.png';
import CreativeStudioImg from '../../../assets/branding/Creative Studio.png';
import AgencyPortfolioImg from '../../../assets/branding/Agency Portfolio.png';
import FallbackImg from '../../../assets/branding/Untitled design (47).png';

interface Template {
  id: string;
  name: string;
  category: 'gallery' | 'artist' | 'collector' | 'agency';
  style: 'modern' | 'classic' | 'minimal' | 'bold';
  image: string;
  rating: number;
  downloads: string;
  tags: string[];
  description: string;
  features: string[];
  aiCompatible: boolean;
}

// UserPreferences interface removed (AI quiz removed)

const TemplateSelector: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const selectedFiltersState = useState({
    category: 'all',
    style: 'all',
    rating: 0
  });
  const selectedFilters = selectedFiltersState[0];
  const [searchQuery, setSearchQuery] = useState('');
  // AI quiz and recommendations UI removed per request

  const templates: Template[] = [
    {
      id: '1',
      name: 'Modern Gallery',
      category: 'gallery',
      style: 'modern',
  image: ModernGalleryImg,
      rating: 4.9,
      downloads: '2.3K',
      tags: ['gallery', 'modern', 'clean'],
      description: 'Clean, minimal design perfect for contemporary art exhibitions',
      features: ['Virtual tours', 'Artist profiles', 'Event calendar'],
      aiCompatible: true
    },
    {
      id: '2',
      name: 'Artist Portfolio',
      category: 'artist',
      style: 'minimal',
  image: ArtistPortfolioImg,
      rating: 4.8,
      downloads: '5.1K',
      tags: ['artist', 'portfolio', 'minimal'],
      description: 'Showcase your artwork with stunning visual presentations',
      features: ['Portfolio grid', 'Commission form', 'Social integration'],
      aiCompatible: true
    },
    {
      id: '3',
      name: 'Collection Curator',
      category: 'collector',
      style: 'classic',
  image: CollectionCuratorImg,
      rating: 4.7,
      downloads: '1.8K',
      tags: ['collector', 'classic', 'elegant'],
      description: 'Elegant display for private art collections and investments',
      features: ['Collection tracker', 'Market insights', 'Valuation tools'],
      aiCompatible: true
    },
    {
      id: '4',
      name: 'Contemporary Space',
      category: 'gallery',
      style: 'bold',
  image: ContemporarySpaceImg,
      rating: 4.9,
      downloads: '3.2K',
      tags: ['gallery', 'contemporary', 'bold'],
      description: 'Bold design for cutting-edge contemporary art spaces',
      features: ['Interactive displays', 'Artist interviews', 'Exhibition archive'],
      aiCompatible: true
    },
    {
      id: '5',
      name: 'Creative Studio',
      category: 'artist',
      style: 'modern',
  image: CreativeStudioImg,
      rating: 4.8,
      downloads: '4.5K',
      tags: ['artist', 'studio', 'creative'],
      description: 'Perfect for artists wanting to show their creative process',
      features: ['Process documentation', 'Behind the scenes', 'Studio tours'],
      aiCompatible: true
    },
     {
      id: '6',
      name: 'Agency Portfolio',
      category: 'agency',
      style: 'minimal',
  image: AgencyPortfolioImg,
      rating: 4.6,
      downloads: '2.1K',
      tags: ['agency', 'portfolio', 'professional'],
      description: 'Professional showcase for creative agencies and studios',
      features: ['Project showcase', 'Team profiles', 'Client testimonials'],
      aiCompatible: false
    }
  ];

  const categories = [
    { id: 'all', label: 'All Templates', icon: Layout },
    { id: 'gallery', label: 'Galleries', icon: Palette },
    { id: 'artist', label: 'Artists', icon: Star },
    { id: 'collector', label: 'Collectors', icon: Eye },
    { id: 'agency', label: 'Agencies', icon: Layout }
  ];

  // styles list removed (filters made non-interactive)

  // Filter templates based on selected criteria
  const filteredTemplates = templates.filter(template => {
    const matchesCategory = selectedFilters.category === 'all' || template.category === selectedFilters.category;
    const matchesStyle = selectedFilters.style === 'all' || template.style === selectedFilters.style;
    const matchesRating = template.rating >= selectedFilters.rating;
    const matchesSearch = searchQuery === '' || 
      template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      template.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchesCategory && matchesStyle && matchesRating && matchesSearch;
  });

  // AI recommendations removed per request

  // AI quiz removed; keep function removed per request

  return (
    <section ref={ref} className="py-20 bg-gradient-to-br from-white to-violet-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Smart{' '}
            <span className="gradient-text">Template Selector</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Find your perfect template with AI-powered recommendations based on your preferences
          </p>
        </motion.div>

        {/* AI Recommendation CTA */}
        <motion.div
          className="bg-gradient-to-r from-violet-100 to-emerald-100 rounded-3xl p-8 mb-12 border border-violet-200"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-6 md:mb-0">
              <h3 className="text-2xl font-bold text-gray-900 mb-2 flex items-center">
                <Wand2 className="h-6 w-6 text-violet-600 mr-2" />
                Get AI Recommendations
              </h3>
              <p className="text-gray-600">
                Take our quick quiz and let AI suggest the perfect templates for your needs
              </p>
            </div>
            {/* Start AI Quiz removed per request */}
          </div>
        </motion.div>

  {/* AI Recommendations removed per request */}

        {/* Filters and Search */}
        <motion.div
          className="flex flex-col lg:flex-row gap-6 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          {/* Search Bar */}
          <div className="lg:flex-1">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search templates..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white rounded-2xl border border-gray-200 focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all duration-300"
              />
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-4">
            {/* Category Filter */}
            <div className="flex space-x-2">
              {categories.map((category) => (
                <div
                  key={category.id}
                  className={`flex items-center space-x-2 px-4 py-3 rounded-xl font-medium transition-all duration-300 bg-white text-gray-600 border border-gray-200`}
                >
                  <category.icon className="h-4 w-4" />
                  <span className="hidden sm:inline">{category.label}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Template Grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          layout
        >
          <AnimatePresence>
            {filteredTemplates.map((template, index) => (
              <motion.div
                key={template.id}
                className="group relative bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-500"
                layout
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -50 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -10 }}
              >
                {/* Template Image */}
                <div className="relative h-48 overflow-hidden">
                  <motion.img
                    src={template.image}
                    alt={template.name}
                    loading="lazy"
                    onError={(e) => { (e.currentTarget as HTMLImageElement).src = FallbackImg; }}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* Badges */}
                  <div className="absolute top-4 left-4 flex space-x-2">
                    {template.aiCompatible && (
                      <div className="bg-emerald-500 text-white px-2 py-1 rounded-lg text-xs font-medium">
                        AI Compatible
                      </div>
                    )}
                    <div className="bg-black/50 backdrop-blur-sm text-white px-2 py-1 rounded-lg text-xs font-medium">
                      {template.category}
                    </div>
                  </div>

                  {/* Rating */}
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg px-2 py-1 flex items-center space-x-1">
                    <Star className="h-3 w-3 text-yellow-400 fill-current" />
                    <span className="text-xs font-medium">{template.rating}</span>
                  </div>

                  {/* Hover Actions */}
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    initial={{ scale: 0.8 }}
                    whileHover={{ scale: 1 }}
                  >
                      {/* Hover actions removed per request */}
                  </motion.div>
                </div>

                {/* Template Info */}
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
                    {template.features.slice(0, 2).map((feature, featureIndex) => (
                      <motion.div
                        key={featureIndex}
                        className="flex items-center space-x-2"
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ delay: 0.8 + index * 0.1 + featureIndex * 0.05, duration: 0.4 }}
                      >
                        <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
                        <span className="text-xs text-gray-600">{feature}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {template.tags.slice(0, 3).map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-2 py-1 bg-violet-100 text-violet-700 rounded-lg text-xs font-medium"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* Action Button */}
                  {/* Customize action removed per request */}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* No Results */}
        {filteredTemplates.length === 0 && (
          <motion.div
            className="text-center py-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              No Templates Found
            </h3>
            <p className="text-gray-600 mb-6">
              Try adjusting your filters or search query to find more templates
            </p>
            {/* Reset Filters removed per request */}
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default TemplateSelector;