import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Check, Star, ArrowRight, Zap, Users, Crown, Sparkles } from 'lucide-react';

const PricingSection: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const navigate = useNavigate();
  const [hoveredPlan, setHoveredPlan] = useState<string | null>(null);
  const [isAnnual, setIsAnnual] = useState(true);

  const plans = [
    {
      id: 'starter',
      name: 'Starter',
      description: 'Perfect for individual artists and small galleries',
      monthlyPrice: 29,
      annualPrice: 290,
      icon: Sparkles,
      color: 'emerald',
      popular: false,
      features: [
        'AI Website Builder',
        '5 Premium Templates',
        'Basic Analytics Dashboard',
        'Mobile Responsive Design',
        'SSL Certificate',
        'Community Support'
      ],
      limitations: ['Limited to 1 website', 'Basic AI suggestions'],
      cta: 'Start Free Trial'
    },
    {
      id: 'pro',
      name: 'Professional',
      description: 'For serious artists, collectors, and growing galleries',
      monthlyPrice: 89,
      annualPrice: 890,
      icon: Star,
      color: 'violet',
      popular: true,
      features: [
        'Advanced AI Builder',
        'Full Template Library (100+)',
        'Market Analytics Dashboard',
        'AI Content Suggestions',
        'Real-Time Preview',
        'Multi-Device Compatibility',
        'SEO Optimization',
        'Priority Support',
        'Custom Domain'
      ],
      limitations: ['Up to 5 websites'],
      cta: 'Start Pro Trial'
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      description: 'For agencies, large galleries, and art institutions',
      monthlyPrice: 124,
      annualPrice: 1240,
      icon: Crown,
      color: 'amber',
      popular: false,
      features: [
        'White-Label Platform',
        'Unlimited Websites',
        'Advanced Market Intelligence',
        'Custom AI Training',
        'Team Collaboration',
        'API Access',
        'Custom Integrations',
        'Dedicated Account Manager',
        'On-Premise Deployment',
        'Custom Branding'
      ],
      limitations: [],
      cta: 'Request Demo'
    }
  ];

  const getColorClasses = (color: string) => {
    const colorMap: { [key: string]: { 
      bg: string; 
      text: string; 
      border: string; 
      gradient: string;
      glow: string;
    } } = {
      emerald: { 
        bg: "bg-emerald-50", 
        text: "text-emerald-600", 
        border: "border-emerald-200",
        gradient: "from-emerald-500 to-teal-600",
        glow: "shadow-emerald-500/25"
      },
      violet: { 
        bg: "bg-violet-50", 
        text: "text-violet-600", 
        border: "border-violet-200",
        gradient: "from-violet-600 to-purple-700",
        glow: "shadow-violet-500/25"
      },
      amber: { 
        bg: "bg-amber-50", 
        text: "text-amber-600", 
        border: "border-amber-200",
        gradient: "from-amber-500 to-orange-600",
        glow: "shadow-amber-500/25"
      }
    };
    return colorMap[color] || colorMap.violet;
  };

  return (
    <section ref={ref} className="py-20 bg-gradient-to-b from-white to-violet-50">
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
            <span className="text-sm font-medium text-violet-800">Pricing & Plans</span>
          </motion.div>
          
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Choose Your{' '}
            <span className="gradient-text">Perfect Plan</span>
          </h2>
          
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-8">
            Transparent pricing designed to grow with your art business. 
            All plans include our AI-powered tools and premium support.
          </p>

          {/* Billing Toggle */}
          <motion.div
            className="inline-flex items-center justify-center space-x-4 bg-white rounded-full p-1 shadow-lg border border-gray-200"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <button
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                !isAnnual ? 'bg-violet-800 text-white' : 'text-gray-600'
              }`}
              onClick={() => setIsAnnual(false)}
            >
              Monthly
            </button>
            <button
              className={`px-6 py-2 rounded-full font-medium transition-all flex items-center space-x-2 ${
                isAnnual ? 'bg-violet-800 text-white' : 'text-gray-600'
              }`}
              onClick={() => setIsAnnual(true)}
            >
              <span>Annual</span>
              <span className="bg-emerald-400 text-white text-xs px-2 py-1 rounded-full">
                Save 20%
              </span>
            </button>
          </motion.div>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => {
            const colors = getColorClasses(plan.color);
            const price = isAnnual ? plan.annualPrice : plan.monthlyPrice;
            const monthlyPrice = isAnnual ? Math.round(plan.annualPrice / 12) : plan.monthlyPrice;
            
            return (
              <motion.div
                key={plan.id}
                className={`relative bg-white rounded-3xl border-2 transition-all duration-500 ${
                  plan.popular 
                    ? 'border-violet-300 shadow-2xl scale-105' 
                    : 'border-gray-200 shadow-lg hover:border-violet-200'
                } ${hoveredPlan === plan.id ? 'shadow-2xl' : ''}`}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                whileHover={{ 
                  y: -10,
                  transition: { type: "spring", stiffness: 300, damping: 20 }
                }}
                onHoverStart={() => setHoveredPlan(plan.id)}
                onHoverEnd={() => setHoveredPlan(null)}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <motion.div
                    className="absolute -top-4 left-1/2 transform -translate-x-1/2"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.8 + index * 0.2, duration: 0.6 }}
                  >
                    <div className="bg-gradient-to-r from-violet-600 to-purple-700 text-white px-6 py-2 rounded-full text-sm font-semibold flex items-center space-x-1">
                      <Zap className="h-4 w-4" />
                      <span>Most Popular</span>
                    </div>
                  </motion.div>
                )}

                <div className="p-8">
                  {/* Plan Header */}
                  <div className="text-center mb-8">
                    <motion.div
                      className={`w-16 h-16 ${colors.bg} ${colors.border} border-2 rounded-2xl flex items-center justify-center mx-auto mb-4`}
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                    >
                      <plan.icon className={`h-8 w-8 ${colors.text}`} />
                    </motion.div>
                    
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      {plan.name}
                    </h3>
                    
                    <p className="text-gray-600 text-sm mb-6">
                      {plan.description}
                    </p>

                    {/* Pricing */}
                    <div className="mb-6">
                      <div className="flex items-baseline justify-center">
                        <span className="text-4xl font-bold text-gray-900">
                          ${monthlyPrice}
                        </span>
                        <span className="text-gray-500 ml-1">/month</span>
                      </div>
                      
                      {isAnnual && (
                        <motion.div
                          className="text-emerald-600 text-sm mt-2"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.3 }}
                        >
                          Billed annually (${price}/year)
                        </motion.div>
                      )}
                    </div>
                  </div>

                  {/* Features List */}
                  <div className="mb-8">
                    <ul className="space-y-3">
                      {plan.features.map((feature, featureIndex) => (
                        <motion.li
                          key={featureIndex}
                          className="flex items-center space-x-3"
                          initial={{ opacity: 0, x: -20 }}
                          animate={isInView ? { opacity: 1, x: 0 } : {}}
                          transition={{ 
                            delay: 1 + index * 0.1 + featureIndex * 0.05, 
                            duration: 0.4 
                          }}
                        >
                          <div className="flex-shrink-0">
                            <Check className="h-5 w-5 text-emerald-500" />
                          </div>
                          <span className="text-gray-700 text-sm">{feature}</span>
                        </motion.li>
                      ))}
                      
                      {plan.limitations.map((limitation, limitIndex) => (
                        <motion.li
                          key={`limit-${limitIndex}`}
                          className="flex items-center space-x-3 opacity-60"
                          initial={{ opacity: 0, x: -20 }}
                          animate={isInView ? { opacity: 0.6, x: 0 } : {}}
                          transition={{ 
                            delay: 1.2 + index * 0.1 + limitIndex * 0.05, 
                            duration: 0.4 
                          }}
                        >
                          <div className="flex-shrink-0">
                            <div className="h-5 w-5 border border-gray-300 rounded-full flex items-center justify-center">
                              <div className="h-2 w-2 bg-gray-300 rounded-full" />
                            </div>
                          </div>
                          <span className="text-gray-500 text-sm">{limitation}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA Button */}
                  <motion.button
                    className={`w-full py-4 px-6 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center group ${
                      plan.popular
                        ? 'bg-gradient-to-r from-violet-600 to-purple-700 text-white hover:shadow-lg'
                        : 'border-2 border-gray-200 text-gray-700 hover:border-violet-300 hover:text-violet-700'
                    }`}
                    onClick={() => navigate('/contact')}
                    whileHover={{ 
                      scale: 1.05,
                      boxShadow: plan.popular ? "0 20px 40px rgba(124, 58, 237, 0.3)" : "0 10px 25px rgba(0, 0, 0, 0.1)"
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {plan.cta}
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </motion.button>
                </div>

                {/* Animated Glow Effect */}
                <motion.div
                  className={`absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300 ${colors.glow} ${
                    hoveredPlan === plan.id ? 'opacity-100 shadow-2xl' : ''
                  }`}
                  style={{ zIndex: -1 }}
                />
              </motion.div>
            );
          })}
        </div>

        {/* Additional Features */}
        <motion.div
          className="bg-gradient-to-r from-violet-800 to-emerald-500 rounded-3xl p-8 text-white text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <Users className="h-12 w-12 mx-auto mb-4 opacity-80" />
          <h3 className="text-2xl font-bold mb-4">
            All plans include
          </h3>
          <div className="grid md:grid-cols-4 gap-6 text-sm">
            {[
              'SSL Certificate',
              '99.9% Uptime SLA',
              'Mobile Responsive',
              'Premium Support'
            ].map((feature, index) => (
              <motion.div
                key={feature}
                className="flex items-center justify-center space-x-2"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 1.4 + index * 0.1, duration: 0.6 }}
              >
                <Check className="h-4 w-4" />
                <span>{feature}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.6, duration: 0.8 }}
        >
          <p className="text-gray-600 mb-6">
            Need a custom solution? Our enterprise team can help.
          </p>
          <motion.button
            className="px-8 py-4 border-2 border-violet-800 text-violet-800 rounded-xl font-semibold hover:bg-violet-50 transition-colors inline-flex items-center group"
            onClick={() => navigate('/contact')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Contact Enterprise Sales
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default PricingSection;