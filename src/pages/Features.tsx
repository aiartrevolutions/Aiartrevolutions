import React from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { useRef } from 'react';
import { 
  Wand2, 
  BarChart3, 
  Layout, 
  Brain, 
  Eye, 
  Smartphone,
  Palette,
  TrendingUp,
  Users,
  Zap,
  ArrowRight,
  Play,
  MousePointer2
} from 'lucide-react';

// Import interactive components
import AIBuilderDemo from '../components/interactive/AIBuilderDemo';
import AnalyticsDashboard from '../components/interactive/AnalyticsDashboard';
import TemplateSelector from '../components/interactive/TemplateSelector';
import LivePreview from '../components/interactive/LivePreview';

const Features: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen pt-16"
    >
      {/* Hero Section */}
      <HeroSection />
      
      {/* Core Features */}
      <CoreFeaturesSection />
      
      {/* Interactive Demos */}
      <AIBuilderDemo />
      <AnalyticsDashboard />
      <TemplateSelector />
      <LivePreview />
      
      {/* Integration Features */}
      <IntegrationSection />
      
      {/* CTA Section */}
      <CTASection />
    </motion.div>
  );
};

const HeroSection: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section ref={ref} className="relative py-20 bg-gradient-to-br from-violet-50 via-white to-emerald-50 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <motion.div
            className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-violet-100 to-emerald-100 mb-8"
            initial={{ opacity: 0, scale: 0 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6 }}
          >
            <Zap className="h-4 w-4 text-violet-600 mr-2" />
            <span className="text-sm font-medium text-violet-800">
              Powered by Advanced AI Technology
            </span>
          </motion.div>

          <motion.h1
            className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Revolutionary Features for{' '}
            <span className="gradient-text">Art Professionals</span>
          </motion.h1>

          <motion.p
            className="text-lg text-gray-600 mb-12 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            Explore the advanced, creative tools that make AiArtRevolutions the leading platform for galleries, artists, and collectors worldwide.

          </motion.p>

          {/* Feature Stats */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            {[
              { number: "500+", label: "AI Templates", icon: Layout },
              { number: "98%", label: "Accuracy Rate", icon: Brain },
              { number: "50+", label: "Integrations", icon: Users },
              { number: "<1s", label: "Load Time", icon: Zap }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.8 + index * 0.1, duration: 0.6 }}
              >
                <div className="w-16 h-16 bg-white rounded-2xl shadow-lg border border-violet-100 flex items-center justify-center mx-auto mb-3">
                  <stat.icon className="h-8 w-8 text-violet-600" />
                </div>
                <div className="text-2xl md:text-3xl font-bold text-violet-800 mb-1">
                  {stat.number}
                </div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1, duration: 0.8 }}
          >
            <motion.button
              className="px-8 py-4 bg-gradient-to-r from-violet-800 to-emerald-500 text-white rounded-xl font-semibold flex items-center justify-center group"
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 20px 40px rgba(76, 29, 149, 0.3)"
              }}
              whileTap={{ scale: 0.95 }}
            >
              Download App
              <Play className="ml-2 h-5 w-5 group-hover:scale-110 transition-transform" />
            </motion.button>

            
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const CoreFeaturesSection: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  const features = [
    {
      icon: Wand2,
      title: "AI Website Builder",
      description: "Intelligent drag-and-drop builder that adapts to your content and suggests optimal layouts automatically.",
      details: ["Smart content placement", "Auto-responsive design", "AI color suggestions", "Template customization"],
      color: "violet",
      demo: true
    },
    {
      icon: BarChart3,
      title: "Market Analytics Dashboard",
      description: "Real-time insights into art market trends, pricing analytics, and collector behavior patterns.",
      details: ["Live market data", "Trend predictions", "Price analysis", "Collector insights"],
      color: "emerald",
      demo: true
    },
    {
      icon: Layout,
      title: "Template Library",
      description: "Curated collection of professionally crafted templates, specially and expertly optimized for art businesses.",
      details: ["500+ templates", "Industry-specific", "Mobile-first design", "Regular updates"],
      color: "amber",
      demo: false
    },
    {
      icon: Brain,
      title: "AI Content Suggestions",
      description: "Intelligent recommendations for text, images, and layout improvements based on your niche.",
      details: ["Smart text generation", "Image optimization", "SEO suggestions", "Performance tips"],
      color: "cyan",
      demo: true
    },
    {
      icon: Eye,
      title: "Real-Time Preview",
      description: "Instant preview of changes across all devices with lightning-fast rendering and interactive real-time updates.",
      details: ["Live editing", "Multi-device preview", "Instant updates", "Zero lag interface"],
      color: "pink",
      demo: true
    },
    {
      icon: Smartphone,
      title: "Multi-Device Compatibility",
      description: "Seamless experience across desktop, tablet, and mobile with responsive and adaptive interfaces.",
      details: ["Responsive design", "Touch optimization", "Cross-browser", "Progressive web app"],
      color: "indigo",
      demo: false
    }
  ];

  const getColorClasses = (color: string) => {
    const colorMap: { [key: string]: { bg: string; text: string; gradient: string; } } = {
      violet: { bg: "bg-violet-100", text: "text-violet-600", gradient: "from-violet-500 to-purple-600" },
      emerald: { bg: "bg-emerald-100", text: "text-emerald-600", gradient: "from-emerald-500 to-teal-600" },
      amber: { bg: "bg-amber-100", text: "text-amber-600", gradient: "from-amber-500 to-orange-600" },
      cyan: { bg: "bg-cyan-100", text: "text-cyan-600", gradient: "from-cyan-500 to-blue-600" },
      pink: { bg: "bg-pink-100", text: "text-pink-600", gradient: "from-pink-500 to-rose-600" },
      indigo: { bg: "bg-indigo-100", text: "text-indigo-600", gradient: "from-indigo-500 to-purple-600" }
    };
    return colorMap[color] || colorMap.violet;
  };

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Empowering{' '}
            <span className="gradient-text">Digital Creativity</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            From website creation to data-driven insights, access everything needed to elevate your art business.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const colors = getColorClasses(feature.color);
            
            return (
              <motion.div
                key={index}
                className="group relative bg-white rounded-3xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-500"
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                whileHover={{ y: -10 }}
              >
                {/* Demo Badge */}
                {feature.demo && (
                  <motion.div
                    className="absolute -top-3 -right-3 bg-emerald-400 text-white text-xs px-3 py-1 rounded-full font-medium"
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{ delay: 0.5 + index * 0.1, duration: 0.6 }}
                  >
                    Interactive Demo
                  </motion.div>
                )}

                {/* Icon */}
                <motion.div
                  className={`w-16 h-16 ${colors.bg} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  <feature.icon className={`h-8 w-8 ${colors.text}`} />
                </motion.div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {feature.description}
                </p>

                {/* Feature Details */}
                <ul className="space-y-2 mb-6">
                  {feature.details.map((detail, detailIndex) => (
                    <motion.li
                      key={detailIndex}
                      className="flex items-center space-x-2 text-sm text-gray-600"
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ 
                        delay: 0.8 + index * 0.1 + detailIndex * 0.05, 
                        duration: 0.4 
                      }}
                    >
                      <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />
                      <span>{detail}</span>
                    </motion.li>
                  ))}
                </ul>

                {/* CTA removed per request */}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const IntegrationSection: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  const integrations = [
    { name: "Stripe", icon: "💳", category: "Payments" },
    { name: "Shopify", icon: "🛍️", category: "E-commerce" },
    { name: "Instagram", icon: "📷", category: "Social" },
    { name: "Google Analytics", icon: "📊", category: "Analytics" },
    { name: "Mailchimp", icon: "📧", category: "Marketing" },
    { name: "Zoom", icon: "🎥", category: "Virtual Tours" },
    { name: "PayPal", icon: "💰", category: "Payments" },
    { name: "Facebook", icon: "📘", category: "Social" },
    { name: "WordPress", icon: "📝", category: "Content" },
    { name: "Slack", icon: "💬", category: "Communication" },
    { name: "HubSpot", icon: "🎯", category: "CRM" },
    { name: "Salesforce", icon: "☁️", category: "CRM" }
  ];

  return (
    <section ref={ref} className="py-20 bg-gradient-to-br from-gray-50 to-violet-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Powerful{' '}
            <span className="gradient-text">Integrations</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Connect with 50+ popular tools and services to streamline your workflow and expand functionality
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {integrations.map((integration, index) => (
            <motion.div
              key={integration.name}
              className="group text-center p-6 bg-white rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-500"
              initial={{ opacity: 0, scale: 0.5, rotateY: 180 }}
              animate={isInView ? { opacity: 1, scale: 1, rotateY: 0 } : {}}
              transition={{ delay: index * 0.05, duration: 0.8 }}
              whileHover={{ y: -10, rotateY: 10 }}
            >
              <motion.div
                className="text-4xl mb-4"
                whileHover={{ scale: 1.2, rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                {integration.icon}
              </motion.div>
              <h3 className="font-semibold text-gray-900 mb-1">
                {integration.name}
              </h3>
              <p className="text-xs text-gray-600">
                {integration.category}
              </p>
              
              {/* Connection Indicator */}
              <motion.div
                className="mt-3 w-full h-1 bg-gray-200 rounded-full overflow-hidden"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                transition={{ delay: 0.5 + index * 0.05, duration: 0.8 }}
              >
                <div className="h-full bg-gradient-to-r from-violet-500 to-emerald-500 rounded-full" />
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Integration Benefits */}
        <motion.div
          className="mt-16 bg-white rounded-3xl p-8 shadow-lg border border-gray-100"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Why Choose Our Integration Platform?
          </h3>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: "One-Click Setup",
                description: "Connect your favorite tools in seconds with our pre-built integrations"
              },
              {
                icon: Users,
                title: "Team Collaboration",
                description: "Seamlessly work with your team across all integrated platforms"
              },
              {
                icon: TrendingUp,
                title: "Enhanced Analytics",
                description: "Get unified reporting and insights from all your connected tools"
              }
            ].map((benefit, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 1.2 + index * 0.2, duration: 0.6 }}
              >
                <div className="w-16 h-16 bg-violet-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <benefit.icon className="h-8 w-8 text-violet-600" />
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-2">
                  {benefit.title}
                </h4>
                <p className="text-gray-600">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const CTASection: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section ref={ref} className="py-20 bg-gradient-to-r from-violet-900 to-purple-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Ready to Experience the Future of{' '}
            <span className="text-emerald-400">Art Websites?</span>
          </h2>

          <p className="text-lg text-white/80 mb-12 max-w-3xl mx-auto">
            Join thousands of artists, galleries, and collectors who are already building 
            their digital presence with our revolutionary AI-powered platform.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <motion.button
              className="px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-white rounded-xl font-semibold flex items-center justify-center group"
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 20px 40px rgba(16, 185, 129, 0.3)"
              }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              Start Your Free Trial
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>

            <motion.button
              className="px-8 py-4 border-2 border-white/30 text-white rounded-xl font-semibold hover:bg-white/10 transition-colors flex items-center justify-center group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              <Play className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
              Watch Full Demo
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;