import React, { useState } from 'react';
import { ArrowLeft, Search, ChevronDown, ChevronUp, Book, CreditCard, Settings, MessageCircle, Palette, Zap, Globe, Users } from 'lucide-react';

const HelpCenter = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedSection, setExpandedSection] = useState(null);

  const helpSections = [
    {
      id: 'getting-started',
      title: 'Getting Started',
      icon: <Book className="h-6 w-6" />,
      description: 'Everything you need to know to begin your AI art journey',
      color: 'bg-blue-50 border-blue-200 hover:bg-blue-100',
      iconColor: 'text-blue-600',
      articles: [
        {
          title: 'Creating Your First AI Artwork',
          content: 'Learn how to generate stunning AI art in minutes. Start by selecting a style, entering your prompt, and customizing settings for the perfect result.',
          steps: ['Choose an art style', 'Write a descriptive prompt', 'Select resolution and quality', 'Generate and refine']
        },
        {
          title: 'Understanding AI Art Styles',
          content: 'Explore different artistic styles from photorealistic to abstract, impressionist to cyberpunk. Each style offers unique possibilities for your creative vision.',
          steps: ['Browse style gallery', 'Preview style examples', 'Experiment with combinations', 'Save favorite styles']
        },
        {
          title: 'Prompt Writing Best Practices',
          content: 'Master the art of writing effective prompts. Use descriptive language, specify details, and learn keywords that produce better results.',
          steps: ['Start with clear descriptions', 'Add artistic modifiers', 'Specify lighting and mood', 'Refine based on results']
        }
      ]
    },
    {
      id: 'account-billing',
      title: 'Account & Billing',
      icon: <CreditCard className="h-6 w-6" />,
      description: 'Manage your subscription, billing, and account preferences',
      color: 'bg-green-50 border-green-200 hover:bg-green-100',
      iconColor: 'text-green-600',
      articles: [
        {
          title: 'Subscription Plans & Features',
          content: 'Compare our plans to find the perfect fit. From free tier to professional, each plan offers different generation limits and advanced features.',
          steps: ['Review plan features', 'Compare generation limits', 'Check exclusive tools', 'Upgrade when ready']
        },
        {
          title: 'Managing Your Billing',
          content: 'Update payment methods, view invoices, and manage your subscription. All billing operations are secure and straightforward.',
          steps: ['Access billing dashboard', 'Update payment info', 'Download invoices', 'Manage auto-renewal']
        },
        {
          title: 'Account Security',
          content: 'Keep your account safe with two-factor authentication, strong passwords, and regular security reviews.',
          steps: ['Enable 2FA', 'Update password', 'Review login history', 'Set security preferences']
        }
      ]
    },
    {
      id: 'tools-features',
      title: 'Tools & Features',
      icon: <Palette className="h-6 w-6" />,
      description: 'Advanced features and tools to enhance your AI art creation',
      color: 'bg-purple-50 border-purple-200 hover:bg-purple-100',
      iconColor: 'text-purple-600',
      articles: [
        {
          title: 'Advanced Generation Settings',
          content: 'Fine-tune your AI art with advanced controls. Adjust sampling methods, guidance scale, and seed values for precise results.',
          steps: ['Access advanced panel', 'Adjust guidance scale', 'Set custom seeds', 'Experiment with samplers']
        },
        {
          title: 'Image Enhancement Tools',
          content: 'Upscale, enhance, and refine your generated artwork. Use our suite of post-processing tools for professional results.',
          steps: ['Select enhancement type', 'Choose quality settings', 'Apply filters', 'Download enhanced image']
        },
        {
          title: 'Batch Generation',
          content: 'Create multiple variations efficiently. Generate several images with different settings or slight prompt variations.',
          steps: ['Set up batch parameters', 'Define variations', 'Queue generations', 'Review and select favorites']
        }
      ]
    },
    {
      id: 'community',
      title: 'Community & Sharing',
      icon: <Users className="h-6 w-6" />,
      description: 'Connect with other artists and share your creations',
      color: 'bg-orange-50 border-orange-200 hover:bg-orange-100',
      iconColor: 'text-orange-600',
      articles: [
        {
          title: 'Sharing Your Artwork',
          content: 'Share your AI creations with the community. Get feedback, inspire others, and discover new techniques.',
          steps: ['Create gallery profile', 'Upload your artwork', 'Add descriptions', 'Engage with community']
        },
        {
          title: 'Following Other Artists',
          content: 'Discover amazing artists and follow their work. Get inspired by different styles and techniques.',
          steps: ['Browse artist profiles', 'Follow favorites', 'Like and comment', 'Build your network']
        },
        {
          title: 'Community Guidelines',
          content: 'Our community standards ensure a positive, creative environment for all users. Please review our guidelines.',
          steps: ['Read guidelines', 'Report inappropriate content', 'Respect copyright', 'Be supportive']
        }
      ]
    },
    {
      id: 'technical-support',
      title: 'Technical Support',
      icon: <Settings className="h-6 w-6" />,
      description: 'Troubleshooting, bug reports, and technical assistance',
      color: 'bg-red-50 border-red-200 hover:bg-red-100',
      iconColor: 'text-red-600',
      articles: [
        {
          title: 'Common Issues & Solutions',
          content: 'Quick fixes for the most common problems. Most issues can be resolved with these simple troubleshooting steps.',
          steps: ['Clear browser cache', 'Check internet connection', 'Try different browser', 'Restart application']
        },
        {
          title: 'Reporting Bugs',
          content: 'Help us improve by reporting bugs. Include screenshots and detailed steps to help our team resolve issues quickly.',
          steps: ['Document the issue', 'Include screenshots', 'Describe expected behavior', 'Submit bug report']
        },
        {
          title: 'Performance Optimization',
          content: 'Get the best performance from AiArtRevolutions. Optimize your browser settings and system for faster generation.',
          steps: ['Check system requirements', 'Update browser', 'Close unnecessary tabs', 'Adjust quality settings']
        }
      ]
    },
    {
      id: 'api-integrations',
      title: 'API & Integrations',
      icon: <Zap className="h-6 w-6" />,
      description: 'Developer resources and third-party integrations',
      color: 'bg-indigo-50 border-indigo-200 hover:bg-indigo-100',
      iconColor: 'text-indigo-600',
      articles: [
        {
          title: 'API Documentation',
          content: 'Comprehensive API docs for developers. Integrate AI art generation into your applications with our powerful API.',
          steps: ['Get API key', 'Read documentation', 'Test endpoints', 'Build integration']
        },
        {
          title: 'Third-party Tools',
          content: 'Connect with popular design tools and platforms. Streamline your workflow with native integrations.',
          steps: ['Browse integrations', 'Install plugins', 'Authenticate accounts', 'Sync your work']
        },
        {
          title: 'Webhook Setup',
          content: 'Automate workflows with webhooks. Get real-time notifications when generations complete or errors occur.',
          steps: ['Configure webhook URL', 'Set event triggers', 'Test webhook delivery', 'Handle responses']
        }
      ]
    }
  ];

  const filteredSections = helpSections.filter(section =>
    section.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    section.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    section.articles.some(article => 
      article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.content.toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const toggleSection = (sectionId) => {
    setExpandedSection(expandedSection === sectionId ? null : sectionId);
  };

  const quickActions = [
    { title: 'Live Chat Support', icon: <MessageCircle className="h-5 w-5" />, color: 'bg-blue-600 hover:bg-blue-700' },
    { title: 'Video Tutorials', icon: <Globe className="h-5 w-5" />, color: 'bg-green-600 hover:bg-green-700' },
    { title: 'Contact Support', icon: <Settings className="h-5 w-5" />, color: 'bg-purple-600 hover:bg-purple-700' }
  ];

  return (
    <div className="min-h-screen pt-16 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-8">
          <button className="mb-6 inline-flex items-center text-violet-700 hover:text-violet-900 transition-colors font-medium">
            <ArrowLeft className="h-4 w-4 mr-2" /> Back to Dashboard
          </button>

          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Help Center
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Everything you need to master AI art creation. Find guides, troubleshooting tips, and expert advice.
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative max-w-2xl mx-auto mb-8">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search help articles, guides, and FAQs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent text-lg shadow-sm"
            />
          </div>

          {/* Quick Actions */}
          <div className="flex justify-center space-x-4 mb-12">
            {quickActions.map((action, index) => (
              <button
                key={index}
                className={`inline-flex items-center px-4 py-2 rounded-lg text-white font-medium transition-all hover:scale-105 ${action.color} shadow-lg`}
              >
                {action.icon}
                <span className="ml-2">{action.title}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Help Sections */}
        <div className="grid gap-6">
          {filteredSections.map((section) => (
            <div
              key={section.id}
              className={`rounded-2xl border-2 transition-all duration-200 ${section.color} shadow-sm hover:shadow-lg`}
            >
              <button
                onClick={() => toggleSection(section.id)}
                className="w-full p-6 text-left flex items-center justify-between"
              >
                <div className="flex items-center space-x-4">
                  <div className={`${section.iconColor}`}>
                    {section.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-1">
                      {section.title}
                    </h3>
                    <p className="text-gray-600">
                      {section.description}
                    </p>
                  </div>
                </div>
                {expandedSection === section.id ? (
                  <ChevronUp className="h-5 w-5 text-gray-500" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-gray-500" />
                )}
              </button>

              {expandedSection === section.id && (
                <div className="px-6 pb-6">
                  <div className="bg-white rounded-xl p-6 shadow-sm border">
                    <div className="grid gap-6">
                      {section.articles.map((article, index) => (
                        <div key={index} className="border-b border-gray-100 last:border-b-0 pb-6 last:pb-0">
                          <h4 className="text-lg font-semibold text-gray-900 mb-3">
                            {article.title}
                          </h4>
                          <p className="text-gray-700 mb-4 leading-relaxed">
                            {article.content}
                          </p>
                          <div className="bg-gray-50 rounded-lg p-4">
                            <h5 className="font-medium text-gray-900 mb-3">Quick Steps:</h5>
                            <div className="grid sm:grid-cols-2 gap-2">
                              {article.steps.map((step, stepIndex) => (
                                <div key={stepIndex} className="flex items-center space-x-2">
                                  <div className="w-6 h-6 rounded-full bg-violet-100 text-violet-600 flex items-center justify-center text-sm font-medium">
                                    {stepIndex + 1}
                                  </div>
                                  <span className="text-sm text-gray-700">{step}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-16 text-center">
          <div className="bg-white rounded-2xl p-8 shadow-lg border">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Still need help?</h3>
            <p className="text-gray-600 mb-6">
              Can't find what you're looking for? Our support team is here to help you succeed.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-violet-600 hover:bg-violet-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                Contact Support Team
              </button>
              <button className="border border-gray-300 hover:border-gray-400 text-gray-700 px-6 py-3 rounded-lg font-medium transition-colors">
                Schedule a Demo
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpCenter;