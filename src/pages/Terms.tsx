import React, { useState, useEffect } from 'react';
import { ArrowLeft, FileText, Search, ChevronDown, ChevronUp, Clock, Mail, Phone, AlertCircle, Shield, Scale } from 'lucide-react';

const Terms = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeSection, setActiveSection] = useState('');

  // Extract sections from the original content
  const sections = [
    {
      id: 'intro',
      title: 'Introduction',
      icon: <FileText className="h-5 w-5" />,
      content: (
        <div>
          <p><strong>Last updated:</strong> August 28, 2025</p>
          <p>Please read these terms and conditions carefully before using Our Service.</p>
        </div>
      )
    },
    {
      id: 'definitions',
      title: 'Interpretation and Definitions',
      icon: <FileText className="h-5 w-5" />,
      content: (
        <div>
          <h3 className="text-lg font-semibold mt-6 mb-3">Interpretation</h3>
          <p>
            The words of which the initial letter is capitalized have meanings defined under the following conditions. The following definitions shall have the same meaning regardless of whether they appear in singular or in plural.
          </p>

          <h3 className="text-lg font-semibold mt-6 mb-3">Definitions</h3>
          <p>For the purposes of these Terms and Conditions:</p>
          <ul className="space-y-3 mt-4">
            <li>
              <p><strong>Affiliate</strong> means an entity that controls, is controlled by or is under common control with a party, where "control" means ownership of 50% or more of the shares, equity interest or other securities entitled to vote for election of directors or other managing authority.</p>
            </li>
            <li>
              <p><strong>Country</strong> refers to: New York, United States</p>
            </li>
            <li>
              <p><strong>Company</strong> (referred to as either "the Company", "We", "Us" or "Our" in this Agreement) refers to AiArtRevolutions.</p>
            </li>
            <li>
              <p><strong>Device</strong> means any device that can access the Service such as a computer, a cellphone or a digital tablet.</p>
            </li>
            <li>
              <p><strong>Service</strong> refers to the Website.</p>
            </li>
            <li>
              <p><strong>Terms and Conditions</strong> (also referred as "Terms") mean these Terms and Conditions that form the entire agreement between You and the Company regarding the use of the Service. This Terms and Conditions agreement has been created with the help of the <a href="https://www.termsfeed.com/terms-conditions-generator/" target="_blank" rel="noopener noreferrer" className="text-emerald-600 hover:underline">Terms and Conditions Generator</a>.</p>
            </li>
            <li>
              <p><strong>Third-party Social Media Service</strong> means any services or content (including data, information, products or services) provided by a third-party that may be displayed, included or made available by the Service.</p>
            </li>
            <li>
              <p><strong>Website</strong> refers to AiArtRevolutions, accessible from <a href="https://aiartrevolutions.com/" rel="external nofollow noopener" target="_blank" className="text-emerald-600 hover:underline">https://aiartrevolutions.com/</a></p>
            </li>
            <li>
              <p><strong>You</strong> means the individual accessing or using the Service, or the company, or other legal entity on behalf of which such individual is accessing or using the Service, as applicable.</p>
            </li>
          </ul>
        </div>
      )
    },
    {
      id: 'acknowledgment',
      title: 'Acknowledgment',
      icon: <Shield className="h-5 w-5" />,
      content: (
        <div>
          <p>
            These are the Terms and Conditions governing the use of this Service and the agreement that operates between You and the Company. These Terms and Conditions set out the rights and obligations of all users regarding the use of the Service.
          </p>
          <p>
            Your access to and use of the Service is conditioned on Your acceptance of and compliance with these Terms and Conditions. These Terms and Conditions apply to all visitors, users and others who access or use the Service.
          </p>
          <p>
            By accessing or using the Service You agree to be bound by these Terms and Conditions. If You disagree with any part of these Terms and Conditions then You may not access the Service.
          </p>
          <p>
            You represent that you are over the age of 18. The Company does not permit those under 18 to use the Service.
          </p>
          <p>
            Your access to and use of the Service is also conditioned on Your acceptance of and compliance with the Privacy Policy of the Company. Our Privacy Policy describes Our policies and procedures on the collection, use and disclosure of Your personal information when You use the Application or the Website and tells You about Your privacy rights and how the law protects You. Please read Our Privacy Policy carefully before using Our Service.
          </p>
        </div>
      )
    },
    {
      id: 'links',
      title: 'Links to Other Websites',
      icon: <FileText className="h-5 w-5" />,
      content: (
        <div>
          <p>
            Our Service may contain links to third-party web sites or services that are not owned or controlled by the Company.
          </p>
          <p>
            The Company has no control over, and assumes no responsibility for, the content, privacy policies, or practices of any third party web sites or services. You further acknowledge and agree that the Company shall not be responsible or liable, directly or indirectly, for any damage or loss caused or alleged to be caused by or in connection with the use of or reliance on any such content, goods or services available on or through any such web sites or services.
          </p>
          <p>We strongly advise You to read the terms and conditions and privacy policies of any third-party web sites or services that You visit.</p>
        </div>
      )
    },
    {
      id: 'termination',
      title: 'Termination',
      icon: <AlertCircle className="h-5 w-5" />,
      content: (
        <div>
          <p>
            We may terminate or suspend Your access immediately, without prior notice or liability, for any reason whatsoever, including without limitation if You breach these Terms and Conditions.
          </p>
          <p>Upon termination, Your right to use the Service will cease immediately.</p>
        </div>
      )
    },
    {
      id: 'liability',
      title: 'Limitation of Liability',
      icon: <Shield className="h-5 w-5" />,
      content: (
        <div>
          <p>
            Notwithstanding any damages that You might incur, the entire liability of the Company and any of its suppliers under any provision of this Terms and Your exclusive remedy for all of the foregoing shall be limited to the amount actually paid by You through the Service or 100 USD if You haven't purchased anything through the Service.
          </p>
          <p>
            To the maximum extent permitted by applicable law, in no event shall the Company or its suppliers be liable for any special, incidental, indirect, or consequential damages whatsoever (including, but not limited to, damages for loss of profits, loss of data or other information, for business interruption, for personal injury, loss of privacy arising out of or in any way related to the use of or inability to use the Service, third-party software and/or third-party hardware used with the Service, or otherwise in connection with any provision of this Terms), even if the Company or any supplier has been advised of the possibility of such damages and even if the remedy fails of its essential purpose.
          </p>
          <p>
            Some states do not allow the exclusion of implied warranties or limitation of liability for incidental or consequential damages, which means that some of the above limitations may not apply. In these states, each party's liability will be limited to the greatest extent permitted by law.
          </p>
        </div>
      )
    },
    {
      id: 'disclaimer',
      title: '"AS IS" and "AS AVAILABLE" Disclaimer',
      icon: <AlertCircle className="h-5 w-5" />,
      content: (
        <div>
          <p>
            The Service is provided to You "AS IS" and "AS AVAILABLE" and with all faults and defects without warranty of any kind. To the maximum extent permitted under applicable law, the Company, on its own behalf and on behalf of its Affiliates and its and their respective licensors and service providers, expressly disclaims all warranties, whether express, implied, statutory or otherwise, with respect to the Service, including all implied warranties of merchantability, fitness for a particular purpose, title and non-infringement, and warranties that may arise out of course of dealing, course of performance, usage or trade practice. Without limitation to the foregoing, the Company provides no warranty or undertaking, and makes no representation of any kind that the Service will meet Your requirements, achieve any intended results, be compatible or work with any other software, applications, systems or services, operate without interruption, meet any performance or reliability standards or be error free or that any errors or defects can or will be corrected.
          </p>
          <p>
            Without limiting the foregoing, neither the Company nor any of the company's provider makes any representation or warranty of any kind, express or implied: (i) as to the operation or availability of the Service, or the information, content, and materials or products included thereon; (ii) that the Service will be uninterrupted or error-free; (iii) as to the accuracy, reliability, or currency of any information or content provided through the Service; or (iv) that the Service, its servers, the content, or e-mails sent from or on behalf of the Company are free of viruses, scripts, trojan horses, worms, malware, timebombs or other harmful components.
          </p>
          <p>
            Some jurisdictions do not allow the exclusion of certain types of warranties or limitations on applicable statutory rights of a consumer, so some or all of the above exclusions and limitations may not apply to You. But in such a case the exclusions and limitations set forth in this section shall be applied to the greatest extent enforceable under applicable law.
          </p>
        </div>
      )
    },
    {
      id: 'governing-law',
      title: 'Governing Law',
      icon: <Scale className="h-5 w-5" />,
      content: (
        <div>
          <p>The laws of the Country, excluding its conflicts of law rules, shall govern this Terms and Your use of the Service. Your use of the Application may also be subject to other local, state, national, or international laws.</p>
        </div>
      )
    },
    {
      id: 'disputes',
      title: 'Disputes Resolution',
      icon: <Scale className="h-5 w-5" />,
      content: (
        <div>
          <p>If You have any concern or dispute about the Service, You agree to first try to resolve the dispute informally by contacting the Company.</p>
        </div>
      )
    },
    {
      id: 'eu-users',
      title: 'For European Union (EU) Users',
      icon: <Shield className="h-5 w-5" />,
      content: (
        <div>
          <p>If You are a European Union consumer, you will benefit from any mandatory provisions of the law of the country in which You are resident.</p>
        </div>
      )
    },
    {
      id: 'us-legal',
      title: 'United States Legal Compliance',
      icon: <Scale className="h-5 w-5" />,
      content: (
        <div>
          <p>
            You represent and warrant that (i) You are not located in a country that is subject to the United States government embargo, or that has been designated by the United States government as a "terrorist supporting" country, and (ii) You are not listed on any United States government list of prohibited or restricted parties.
          </p>
        </div>
      )
    },
    {
      id: 'severability',
      title: 'Severability and Waiver',
      icon: <FileText className="h-5 w-5" />,
      content: (
        <div>
          <h3 className="text-lg font-semibold mt-6 mb-3">Severability</h3>
          <p>
            If any provision of these Terms is held to be unenforceable or invalid, such provision will be changed and interpreted to accomplish the objectives of such provision to the greatest extent possible under applicable law and the remaining provisions will continue in full force and effect.
          </p>
          <h3 className="text-lg font-semibold mt-6 mb-3">Waiver</h3>
          <p>
            Except as provided herein, the failure to exercise a right or to require performance of an obligation under these Terms shall not affect a party's ability to exercise such right or require such performance at any time thereafter nor shall the waiver of a breach constitute a waiver of any subsequent breach.
          </p>
        </div>
      )
    },
    {
      id: 'translation',
      title: 'Translation Interpretation',
      icon: <FileText className="h-5 w-5" />,
      content: (
        <div>
          <p>
            These Terms and Conditions may have been translated if We have made them available to You on our Service.
            You agree that the original English text shall prevail in the case of a dispute.
          </p>
        </div>
      )
    },
    {
      id: 'changes',
      title: 'Changes to These Terms and Conditions',
      icon: <AlertCircle className="h-5 w-5" />,
      content: (
        <div>
          <p>
            We reserve the right, at Our sole discretion, to modify or replace these Terms at any time. If a revision is material We will make reasonable efforts to provide at least 30 days' notice prior to any new terms taking effect. What constitutes a material change will be determined at Our sole discretion.
          </p>
          <p>
            By continuing to access or use Our Service after those revisions become effective, You agree to be bound by the revised terms. If You do not agree to the new terms, in whole or in part, please stop using the website and the Service.
          </p>
        </div>
      )
    },
    {
      id: 'contact',
      title: 'Contact Us',
      icon: <Phone className="h-5 w-5" />,
      content: (
        <div>
          <p>If you have any questions about these Terms and Conditions, You can contact us:</p>
          <ul className="mt-2 space-y-2">
            <li>By email: <a href="mailto:connect@aiartrevolutions.com" className="text-emerald-600 hover:underline">connect@aiartrevolutions.com</a></li>
            <li>By phone number: <a href="tel:+18303941915" className="text-emerald-600 hover:underline">+1 830-394-1915</a></li>
          </ul>
        </div>
      )
    }
  ];

  const [expandedSections, setExpandedSections] = useState(new Set(['intro']));

  const toggleSection = (sectionId) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(sectionId)) {
      newExpanded.delete(sectionId);
    } else {
      newExpanded.add(sectionId);
    }
    setExpandedSections(newExpanded);
  };

  const filteredSections = sections.filter(section =>
    section.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      
      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetBottom = offsetTop + element.offsetHeight;
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Key highlights for the terms
  const keyHighlights = [
    {
      title: 'Age Requirement',
      description: 'Users must be over 18 years old',
      icon: <AlertCircle className="h-5 w-5 text-orange-600" />
    },
    {
      title: 'Service Availability',
      description: 'Service provided "AS IS" without warranties',
      icon: <Shield className="h-5 w-5 text-blue-600" />
    },
    {
      title: 'Liability Limit',
      description: 'Limited to $100 USD or amount paid',
      icon: <Scale className="h-5 w-5 text-purple-600" />
    },
    {
      title: 'Termination Rights',
      description: 'We may terminate access for any reason',
      icon: <AlertCircle className="h-5 w-5 text-red-600" />
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Sticky Header */}
      <div className="bg-white shadow-sm border-b sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button className="inline-flex items-center text-emerald-600 hover:text-emerald-700 font-medium transition-colors">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </button>
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <Clock className="h-4 w-4" />
              <span>Last updated: August 28, 2025</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-80 lg:sticky lg:top-24 lg:self-start">
            <div className="bg-white rounded-xl shadow-sm border p-6 mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                <FileText className="h-5 w-5 mr-2 text-emerald-600" />
                Terms & Conditions
              </h2>
              
              {/* Search */}
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search sections..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm"
                />
              </div>

              {/* Navigation */}
              <nav className="space-y-1">
                {filteredSections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => scrollToSection(section.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center ${
                      activeSection === section.id
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                    }`}
                  >
                    {section.icon}
                    <span className="ml-2">{section.title}</span>
                  </button>
                ))}
              </nav>

              {/* Contact Info */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-3">Questions?</h3>
                <div className="space-y-2">
                  <a
                    href="mailto:connect@aiartrevolutions.com"
                    className="flex items-center text-sm text-gray-600 hover:text-emerald-600 transition-colors"
                  >
                    <Mail className="h-4 w-4 mr-2" />
                    connect@aiartrevolutions.com
                  </a>
                  <a
                    href="tel:+18303941915"
                    className="flex items-center text-sm text-gray-600 hover:text-emerald-600 transition-colors"
                  >
                    <Phone className="h-4 w-4 mr-2" />
                    +1 830-394-1915
                  </a>
                </div>
              </div>
            </div>

            {/* Key Highlights */}
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Key Points</h3>
              <div className="space-y-3">
                {keyHighlights.map((highlight, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    {highlight.icon}
                    <div>
                      <h4 className="text-sm font-medium text-gray-900">{highlight.title}</h4>
                      <p className="text-xs text-gray-600">{highlight.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Header */}
            <div className="bg-white rounded-xl shadow-sm border p-8 mb-8">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">Terms and Conditions</h1>
              <p className="text-lg text-gray-600">
                Legal terms governing your use of AiArtRevolutions. Please read carefully before using our service.
              </p>
            </div>

            {/* Important Notice */}
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 mb-8">
              <div className="flex items-start space-x-3">
                <AlertCircle className="h-6 w-6 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-amber-900 mb-2">Important Notice</h3>
                  <p className="text-amber-800 text-sm leading-relaxed">
                    By using our service, you agree to these terms. If you don't agree with any part of these terms, 
                    please do not use our service. Users must be over 18 years old to use AiArtRevolutions.
                  </p>
                </div>
              </div>
            </div>

            {/* Sections */}
            <div className="space-y-4">
              {filteredSections.map((section) => (
                <div
                  key={section.id}
                  id={section.id}
                  className="bg-white rounded-xl shadow-sm border hover:shadow-md transition-shadow"
                >
                  <button
                    onClick={() => toggleSection(section.id)}
                    className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 rounded-t-xl transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="text-emerald-600">
                        {section.icon}
                      </div>
                      <h2 className="text-xl font-semibold text-gray-900">
                        {section.title}
                      </h2>
                    </div>
                    {expandedSections.has(section.id) ? (
                      <ChevronUp className="h-5 w-5 text-gray-500 flex-shrink-0" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-gray-500 flex-shrink-0" />
                    )}
                  </button>

                  {expandedSections.has(section.id) && (
                    <div className="px-6 pb-6">
                      <div className="prose prose-gray max-w-none text-gray-700 leading-relaxed">
                        {section.content}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Footer CTA */}
            <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-xl p-8 text-center text-white mt-12">
              <h3 className="text-2xl font-bold mb-4">Questions About Our Terms?</h3>
              <p className="text-emerald-100 mb-6">
                Our legal team is here to help clarify any questions you may have about these terms and conditions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="mailto:connect@aiartrevolutions.com"
                  className="bg-white text-emerald-600 px-6 py-3 rounded-lg font-medium hover:bg-emerald-50 transition-colors"
                >
                  Contact Legal Team
                </a>
                <a
                  href="tel:+18303941915"
                  className="border border-white text-white px-6 py-3 rounded-lg font-medium hover:bg-white hover:text-emerald-600 transition-colors"
                >
                  Call Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Terms;