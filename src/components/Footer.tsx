import React from 'react';
import { Twitter, Linkedin, ArrowUp, Youtube, Facebook } from 'lucide-react';
import { Link } from 'react-router-dom';
import QuoraIcon from '../components/icons/QuoraIcon';

const Footer = () => {
  // newsletter removed
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    product: [
      { name: 'Features', href: '/features' },
      { name: 'Contact', href: '/contact' },
      { name: 'Home', href: '/home' },
      { name: 'About', href: '/about' },
    ],
    support: [
      { name: 'Help Center', href: '/help' },
      { name: 'Documentation', href: '/documentation' },
      { name: 'Contact Us', href: '/contact' },
      { name: 'FAQ', href: '/faq' },
    ],
    legal: [
      { name: 'Privacy', href: '/privacy' },
      { name: 'Terms', href: '/terms' },
    ]
  };

  const socialLinks = [
    { icon: Linkedin, href: 'https://www.linkedin.com/company/ai-art-revolutions/', name: 'LinkedIn' },
    { icon: Twitter, href: 'https://x.com/RevolutionsArt', name: 'X' },
    { icon: Youtube, href: 'https://www.youtube.com/@AIArtRevolutions', name: 'YouTube' },
  { icon: QuoraIcon, href: 'https://www.quora.com/profile/AI-Art-Revolutions', name: 'Quora' },
    { icon: Facebook, href: 'https://www.facebook.com/AIArtRevolutions/', name: 'Facebook' }
  ];

  const renderIcon = (s: any) => {
    if (s.img) return <img src={s.img} alt={s.name} className="h-5 w-5" />;
    if (s.icon) return React.createElement(s.icon, { className: 'h-5 w-5' });
    return null;
  };

  // newsletter handler removed

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-900 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
  {/* Newsletter Section removed per request */}

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <img 
                src={new URL('../../assets/branding/AiArtRevolutions (1).svg', import.meta.url).href} 
                alt="AiArtRevolutions Logo" 
                className="h-16 md:h-20 w-auto"
              />
            </div>
            <p className="text-gray-300 text-sm mb-6">
             Guiding artists, art galleries, and collectors to build stunning websites in minutes with AI design, easy customization, built-in analytics, and scalable growth, so your art connects with the right audience.

            </p>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="text-gray-400 hover:text-emerald-400 transition-colors transform hover:scale-110 flex items-center"
                  title={social.name}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {renderIcon(social)}
                </a>
              ))}
            </div>
          </div>

          {/* Links Sections */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                {category}
              </h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.name}>
                    {link.href && link.href.startsWith('/') ? (
                      <Link
                        to={link.href}
                        className="text-gray-300 hover:text-emerald-400 text-sm transition-colors relative group"
                      >
                        {link.name}
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-emerald-400 transition-all duration-300 group-hover:w-full"></span>
                      </Link>
                    ) : (
                      <a
                        href={link.href}
                        className="text-gray-300 hover:text-emerald-400 text-sm transition-colors relative group"
                      >
                        {link.name}
                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-emerald-400 transition-all duration-300 group-hover:w-full"></span>
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-gray-700 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © {currentYear} AiArtRevolutions. All rights reserved.
          </p>
          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <p className="text-gray-400 text-sm">
              Built with ❤️ for artists
            </p>
            <button
              onClick={scrollToTop}
              className="p-2 bg-gray-800 hover:bg-emerald-600 rounded-full transition-colors transform hover:scale-105"
              title="Back to top"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;