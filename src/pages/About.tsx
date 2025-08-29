import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Users, 
  Target, 
  Lightbulb, 
  Award, 
  ArrowRight, 
  Sparkles,
  Heart,
  Globe,
  TrendingUp,
  Code,
  Palette,
  Brain
} from 'lucide-react';

const About: React.FC = () => {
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
      
      {/* Mission & Vision */}
      <MissionSection />
      
  {/* Team Section removed */}
      
      {/* Story Section */}
      <StorySection />
      
      {/* Values Section */}
      <ValuesSection />
      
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
            <Heart className="h-4 w-4 text-violet-600 mr-2" />
            <span className="text-sm font-medium text-violet-800">
              About AiArtRevolutions
            </span>
          </motion.div>

          <motion.h1
            className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Empowering the Art Community with{' '}
            <span className="gradient-text">AI Innovation</span>
          </motion.h1>

          <motion.p
            className="text-lg text-gray-600 mb-12 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            We're revolutionizing how artists, galleries, and collectors build their digital presence 
            through intelligent website creation and comprehensive market insights.
          </motion.p>

          {/* Key Stats */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            {[
              { number: "10K+", label: "Art Journeys", icon: Users },
              { number: "500+", label: "Templates Created", icon: Palette },
              { number: "98%", label: "Customer Satisfaction", icon: Award },
              { number: "50+", label: "Countries Served", icon: Globe }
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
        </div>
      </div>
    </section>
  );
};

const MissionSection: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  const missions = [
    {
      icon: Target,
      title: "Our Mission",
      description: "To democratize access to professional web presence for the art community through AI-powered technology.",
      details: "We believe every artist, gallery, and collector deserves a digital presence that showcases their passion and supports their business.",
      color: "violet"
    },
    {
      icon: Lightbulb,
      title: "Our Influence",
      description: "Advancing how the art world connects, discovers, and transacts efficiently in the digital age.",
      details: "We envision a world where technology seamlessly bridges the gap between artistic creativity and business success.",
      color: "emerald"
    },
    {
      icon: TrendingUp,
      title: "Our Impact",
      description: "Transforming how the art world connects, discovers, and transacts in the digital age.",
      details: "Through data-driven insights and intelligent automation, we're helping reshape the future of the art market.",
      color: "amber"
    }
  ];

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
            Our{' '}
            <span className="gradient-text">Purpose</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Driven by passion for art and innovation, we're building the future of digital art presence
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {missions.map((mission, index) => (
            <motion.div
              key={index}
              className="group relative bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-500"
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.2, duration: 0.8 }}
              whileHover={{ y: -10 }}
            >
              <motion.div
                className={`w-16 h-16 bg-${mission.color}-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
              >
                <mission.icon className={`h-8 w-8 text-${mission.color}-600`} />
              </motion.div>

              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {mission.title}
              </h3>
              
              <p className="text-gray-700 mb-6 leading-relaxed font-medium">
                {mission.description}
              </p>

              <p className="text-gray-600 leading-relaxed">
                {mission.details}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// TeamSection removed

const StorySection: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  const storyPoints = [
    {
      year: "2021",
      title: "The Spark",
      description: "Founded by art gallery owner Sarah and AI engineer David, who saw the need for better digital tools in the art world.",
      icon: Lightbulb
    },
    {
      year: "2022",
      title: "First Platform",
      description: "Launched our MVP with 50 templates and basic AI recommendations, serving 100+ early adopters.",
      icon: Code
    },
    {
      year: "2023",
      title: "Rapid Growth",
      description: "Reached 5,000+ users, launched advanced analytics dashboard, and secured Series A funding.",
      icon: TrendingUp
    },
    {
      year: "2024",
      title: "AI Revolution",
      description: "Introduced advanced AI builder, achieved 10K+ users, and expanded globally to 50+ countries.",
      icon: Brain
    }
  ];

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
            The Evolution{' '}
            <span className="gradient-text">of Creativity</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            From a simple idea to a global platform transforming the art world
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-violet-200 via-emerald-200 to-violet-200" />

          <div className="space-y-12">
            {storyPoints.map((point, index) => (
              <motion.div
                key={index}
                className={`flex flex-col lg:flex-row items-center gap-8 ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: index * 0.2, duration: 0.8 }}
              >
                {/* Content Card */}
                <motion.div
                  className="flex-1 bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 shadow-lg border border-gray-100"
                  whileHover={{ scale: 1.02, rotateY: index % 2 === 0 ? 5 : -5 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-violet-100 rounded-xl flex items-center justify-center mr-4">
                      <point.icon className="h-6 w-6 text-violet-600" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-violet-800 mb-1">
                        {point.year}
                      </div>
                      <h3 className="text-xl font-bold text-gray-900">
                        {point.title}
                      </h3>
                    </div>
                  </div>
                  <p className="text-gray-600 leading-relaxed">
                    {point.description}
                  </p>
                </motion.div>

                {/* Timeline Dot */}
                <motion.div
                  className="hidden lg:block w-6 h-6 bg-gradient-to-r from-violet-600 to-emerald-500 rounded-full border-4 border-white shadow-lg z-10"
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{ delay: index * 0.2 + 0.4, duration: 0.6 }}
                  whileHover={{ scale: 1.5 }}
                />

                {/* Spacer for alternating layout */}
                <div className="flex-1 hidden lg:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const ValuesSection: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  const values = [
    {
      icon: Heart,
      title: "Art-First Approach",
      description: "We prioritize the needs and perspectives of the art community in every decision we make."
    },
    {
      icon: Brain,
      title: "Innovation Excellence",
      description: "We leverage cutting-edge AI technology to solve real problems and create meaningful value."
    },
    {
      icon: Users,
      title: "Inclusive Community",
      description: "We believe in making professional tools accessible to artists and galleries of all sizes."
    },
    {
      icon: Globe,
      title: "Global Impact",
      description: "We're building a platform that connects and empowers the worldwide art community."
    }
  ];

  return (
    <section ref={ref} className="py-20 bg-gradient-to-r from-violet-900 to-purple-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Our{' '}
            <span className="text-emerald-400">Core Values</span>
          </h2>
          <p className="text-lg text-white/80 max-w-3xl mx-auto">
           We harness cutting-edge AI technology to solve real problems and create meaningful value.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={index}
              className="text-center group"
              initial={{ opacity: 0, y: 50, scale: 0.8 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              whileHover={{ y: -10 }}
            >
              <motion.div
                className="w-20 h-20 bg-white/10 backdrop-blur-sm rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:bg-emerald-500/20 transition-colors duration-300"
                whileHover={{ scale: 1.1, rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <value.icon className="h-10 w-10 text-emerald-400" />
              </motion.div>
              <h3 className="text-xl font-bold mb-4 group-hover:text-emerald-400 transition-colors duration-300">
                {value.title}
              </h3>
              <p className="text-white/80 leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTASection: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const navigate = useNavigate();

  return (
    <section ref={ref} className="py-20 bg-gradient-to-br from-violet-50 to-emerald-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-violet-100 to-emerald-100 mb-8">
            <Sparkles className="h-4 w-4 text-violet-600 mr-2" />
            <span className="text-sm font-medium text-violet-800">
              Join Our Mission
            </span>
          </div>

          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
            Ready to Transform Your{' '}
            <span className="gradient-text">Art Business?</span>
          </h2>

          <p className="text-lg text-gray-600 mb-12 max-w-3xl mx-auto">
            Join thousands of artists, galleries, and collectors who are already building 
            their digital presence with AiArtRevolutions.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              className="px-8 py-4 bg-gradient-to-r from-violet-800 to-emerald-500 text-white rounded-xl font-semibold flex items-center justify-center group"
              onClick={() => navigate('/contact')}
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 20px 40px rgba(76, 29, 149, 0.3)"
              }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              Start Your Journey
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>

            <motion.button
              className="px-8 py-4 border-2 border-violet-800 text-violet-800 rounded-xl font-semibold hover:bg-violet-50 transition-colors flex items-center justify-center group"
              onClick={() => navigate('/contact')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              Learn More About Us
              <Users className="ml-2 h-5 w-5 group-hover:scale-110 transition-transform" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;