import React, { useState } from 'react';
import { useForm, ValidationError } from '@formspree/react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  MessageCircle, 
  CheckCircle,
  ArrowRight,
  Sparkles,
  Users,
  Calendar,
  Clock,
  Globe
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// FormData interface removed; Formspree handles form data typing

const Contact: React.FC = () => {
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
      
      {/* Contact Form Section */}
      <ContactFormSection />
      
      {/* Contact Information */}
      <ContactInfoSection />
      
      {/* Demo Booking Section */}
      <DemoBookingSection />
      
      {/* Mission Recap */}
      <MissionRecapSection />
    </motion.div>
  );
};

// Simple Formspree-powered contact form component
const FormspreeContact: React.FC = () => {
  const [state, handleSubmit] = useForm('xvgbojyp');

  if (state.succeeded) {
    return (
      <div className="text-center py-12">
        <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="h-10 w-10 text-emerald-600" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-4">Message Sent Successfully!</h3>
        <p className="text-gray-600">Thank you for reaching out. We'll get back to you soon.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
        <input type="text" name="name" required className="w-full px-4 py-3 border border-gray-300 rounded-xl" />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
        <input type="email" name="email" required className="w-full px-4 py-3 border border-gray-300 rounded-xl" />
        <ValidationError prefix="Email" field="email" errors={state.errors} />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Subject *</label>
        <input type="text" name="subject" required className="w-full px-4 py-3 border border-gray-300 rounded-xl" />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Message *</label>
        <textarea name="message" required rows={6} className="w-full px-4 py-3 border border-gray-300 rounded-xl resize-none" />
        <ValidationError prefix="Message" field="message" errors={state.errors} />
      </div>

      <button type="submit" disabled={state.submitting} className="w-full px-8 py-4 bg-gradient-to-r from-violet-800 to-emerald-500 text-white rounded-xl font-semibold">
        {state.submitting ? 'Sending...' : 'Send Message'}
      </button>
    </form>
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
            <MessageCircle className="h-4 w-4 text-violet-600 mr-2" />
            <span className="text-sm font-medium text-violet-800">
              Get in Touch
            </span>
          </motion.div>

          <motion.h1
            className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Let's Build Something{' '}
            <span className="gradient-text">Amazing Together</span>
          </motion.h1>

          <motion.p
            className="text-lg text-gray-600 mb-12 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            Whether you're looking to start your art website, need technical support, 
            or want to explore partnership opportunities, we're here to help.
          </motion.p>

          {/* Quick Stats */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            {[
              { icon: Clock, label: "Response Time", value: "< 2 Hours" },
              { icon: Users, label: "Support Team", value: "24/7 Available" },
              { icon: Globe, label: "Global Reach", value: "50+ Countries" }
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
                <div className="text-xl font-bold text-violet-800 mb-1">
                  {stat.value}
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

const ContactFormSection: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  // Legacy form state removed; using FormspreeContact component for submissions.

  return (
    <section ref={ref} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Contact Form (replaced with Formspree form) */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              Send us a Message
            </h2>

            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6 }}
            >
              <FormspreeContact />
            </motion.div>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            className="lg:pl-8"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-8">
              Other Ways to Reach Us
            </h2>

            <div className="space-y-6 mb-12">
              {[
                { icon: Mail, title: "Email", value: "hello@aiartrevolutions.com", color: "violet" },
                { icon: Phone, title: "Phone", value: "+1 (555) 123-4567", color: "emerald" },
                { icon: MapPin, title: "Address", value: "San Francisco, CA", color: "amber" }
              ].map((contact, index) => (
                <motion.div
                  key={contact.title}
                  className="flex items-center space-x-4 p-4 bg-gradient-to-r from-gray-50 to-white rounded-xl border border-gray-100 hover:shadow-md transition-all duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.6 + index * 0.1, duration: 0.6 }}
                  whileHover={{ x: 10, scale: 1.02 }}
                >
                  <div className={`w-12 h-12 bg-${contact.color}-100 rounded-xl flex items-center justify-center`}>
                    <contact.icon className={`h-6 w-6 text-${contact.color}-600`} />
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">{contact.title}</div>
                    <div className="text-gray-600">{contact.value}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Business Hours */}
            <div className="bg-gradient-to-br from-violet-50 to-emerald-50 rounded-2xl p-6 border border-violet-100">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <Clock className="h-6 w-6 text-violet-600 mr-2" />
                Business Hours
              </h3>
              <div className="space-y-2 text-gray-600">
                <div className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span className="font-medium">9:00 AM - 6:00 PM PST</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span className="font-medium">10:00 AM - 4:00 PM PST</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span className="font-medium">Closed</span>
                </div>
              </div>
              <div className="mt-4 p-3 bg-emerald-100 rounded-lg">
                <p className="text-sm text-emerald-800">
                  🟢 <strong>Emergency Support:</strong> Available 24/7 for critical issues
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const ContactInfoSection: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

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
            Integrated{' '}
            <span className="gradient-text">Support Experience</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Get help through multiple channels with AI-powered assistance and human expertise
          </p>
        </motion.div>

        {/* Chatbot Integration */}
        <motion.div
          className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100 mb-12"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                AI-Powered Chatbot
              </h3>
              <p className="text-gray-600 mb-6">
                Get instant answers to common questions about our platform, features, and pricing. 
                Our AI assistant is trained on our complete knowledge base.
              </p>
              <div className="space-y-3">
                {[
                  "24/7 availability for instant responses",
                  "Context-aware conversations",
                  "Seamless handoff to human agents",
                  "Multi-language support"
                ].map((feature, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center space-x-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.4 + index * 0.1, duration: 0.6 }}
                  >
                    <CheckCircle className="h-5 w-5 text-emerald-500" />
                    <span className="text-gray-700">{feature}</span>
                  </motion.div>
                ))}
              </div>
            </div>
            
            {/* Chatbot Preview */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              <div className="bg-gradient-to-br from-violet-100 to-emerald-100 rounded-2xl p-6 border border-violet-200">
                <div className="bg-white rounded-xl p-4 mb-4 shadow-sm">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-8 h-8 bg-violet-500 rounded-full flex items-center justify-center">
                      <MessageCircle className="h-4 w-4 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">AI Assistant</div>
                      <div className="text-xs text-gray-500">Online</div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="bg-gray-100 rounded-lg p-3">
                      <p className="text-sm text-gray-800">
                        Hi! I'm here to help you with AiArtRevolutions. What would you like to know?
                      </p>
                    </div>
                    <div className="bg-violet-500 text-white rounded-lg p-3 ml-8">
                      <p className="text-sm">
                        How does the AI website builder work?
                      </p>
                    </div>
                    <div className="bg-gray-100 rounded-lg p-3">
                      <p className="text-sm text-gray-800">
                        Great question! Our AI analyzes your content and suggests optimal layouts...
                      </p>
                    </div>
                  </div>
                </div>
                <motion.button
                  className="w-full py-3 bg-violet-600 text-white rounded-xl font-medium hover:bg-violet-700 transition-colors"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Start Chat
                </motion.button>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const DemoBookingSection: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const [selectedTime, setSelectedTime] = useState<string>('');

  const timeSlots = [
    '9:00 AM', '10:00 AM', '11:00 AM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM'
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
            Book a{' '}
            <span className="gradient-text">Personal Demo</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            See AiArtRevolutions in action with a personalized 30-minute demonstration
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Demo Benefits */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              What You'll Get:
            </h3>
            
            <div className="space-y-6">
              {[
                {
                  icon: Sparkles,
                  title: "Personalized Walkthrough",
                  description: "See how AiArtRevolutions works with your specific use case and requirements."
                },
                {
                  icon: Calendar,
                  title: "Live AI Builder Demo",
                  description: "Watch our AI create a website template in real-time based on your art style."
                },
                {
                  icon: Users,
                  title: "Expert Consultation",
                  description: "Get advice from our art and technology experts on growing your digital presence."
                },
                {
                  icon: ArrowRight,
                  title: "Custom Recommendations",
                  description: "Receive tailored suggestions for templates, features, and growth strategies."
                }
              ].map((benefit, index) => (
                <motion.div
                  key={index}
                  className="flex space-x-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                >
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-violet-100 rounded-xl flex items-center justify-center">
                      <benefit.icon className="h-6 w-6 text-violet-600" />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-2">{benefit.title}</h4>
                    <p className="text-gray-600">{benefit.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Booking Interface */}
          <motion.div
            className="bg-gradient-to-br from-violet-50 to-emerald-50 rounded-3xl p-8 border border-violet-100"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Schedule Your Demo
            </h3>

            {/* Calendar */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
              <h4 className="font-semibold text-gray-900 mb-4 flex items-center">
                <Calendar className="h-5 w-5 text-violet-600 mr-2" />
                Select Date & Time
              </h4>
              
              {/* Time Slots */}
              <div className="grid grid-cols-2 gap-3">
                {timeSlots.map((time, index) => (
                  <motion.button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={`p-3 rounded-lg text-sm font-medium transition-all duration-300 ${
                      selectedTime === time
                        ? 'bg-violet-600 text-white shadow-md'
                        : 'bg-gray-100 text-gray-700 hover:bg-violet-100'
                    }`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.6 + index * 0.05, duration: 0.4 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {time}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Book Demo Button */}
            <motion.button
              className="w-full py-4 bg-gradient-to-r from-violet-800 to-emerald-500 text-white rounded-xl font-semibold flex items-center justify-center group hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={!selectedTime}
              whileHover={selectedTime ? { scale: 1.02, boxShadow: "0 20px 40px rgba(76, 29, 149, 0.3)" } : {}}
              whileTap={selectedTime ? { scale: 0.98 } : {}}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              {selectedTime ? `Book Demo for ${selectedTime}` : 'Select Time to Book'}
              <Calendar className="ml-2 h-5 w-5 group-hover:scale-110 transition-transform" />
            </motion.button>

            <p className="text-xs text-gray-600 text-center mt-4">
              All times are in Pacific Standard Time (PST)
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const MissionRecapSection: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const navigate = useNavigate();

  return (
    <section ref={ref} className="py-20 bg-gradient-to-r from-violet-900 to-purple-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm mb-8">
            <Sparkles className="h-4 w-4 mr-2" />
            <span className="text-sm font-medium">Our Mission</span>
          </div>

          <motion.h2
            className="text-3xl md:text-5xl font-bold mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Advancing the Art Community{' '}
            <span className="text-emerald-400">Through AI Innovation</span>
          </motion.h2>

          <motion.p
            className="text-lg text-white/80 mb-12 max-w-4xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            Every artist, gallery, and collector deserves access to professional digital tools. Our platform seamlessly combines intelligent website creation with actionable market insights, empowering the art world to showcase, grow, and succeed online

          </motion.p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              className="px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-white rounded-xl font-semibold flex items-center justify-center group"
              onClick={() => navigate('/contact')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              Start Your Journey
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>

            <motion.button
              className="px-8 py-4 border-2 border-white/30 text-white rounded-xl font-semibold hover:bg-white/10 transition-colors flex items-center justify-center group"
              onClick={() => navigate('/about')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.8, duration: 0.8 }}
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

export default Contact;