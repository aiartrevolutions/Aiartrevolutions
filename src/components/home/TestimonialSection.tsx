import React from 'react';
import Avatar1 from '../../../assets/branding/1.png';
import Avatar2 from '../../../assets/branding/2.png';
import Avatar3 from '../../../assets/branding/3.png';

const testimonials = [
  {
    id: 't1',
    name: 'Marcus Hale',
    role: 'Gallery Owner',
    gender: 'male',
    image: Avatar1,
    quote: 'AiArtRevolutions helped us present exhibitions with a modern, immersive layout our visitors stay longer and engage more.'
  },
  {
    id: 't2',
    name: 'Liam Rodriguez',
    role: 'Digital Artist',
    gender: 'male',
    image: Avatar2,
    quote: 'I built a portfolio in minutes that truly reflects my style. The templates are beautiful and easy to customize.'
  },
  {
    id: 't3',
    name: 'Ava Sinclair',
    role: 'Curator',
    gender: 'female',
    image: Avatar3,
    quote: 'The AI suggestions were surprisingly on point it recommended layouts that showcased our collection perfectly.'
  }
];

const Avatar: React.FC<{ name: string; image?: string; bg?: string }> = ({ name, image, bg = 'bg-violet-100' }) => {
  if (image) {
    return (
      <img src={image} alt={`${name} avatar`} className="w-14 h-14 rounded-full object-cover" />
    );
  }
  const initials = name.split(' ').map(s => s[0]).slice(0,2).join('');
  return (
    <div className={`w-14 h-14 rounded-full flex items-center justify-center text-lg font-semibold ${bg} text-violet-700`}
         aria-hidden="true">
      {initials}
    </div>
  );
};

const TestimonialSection: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">What people are saying</h2>
          <p className="text-gray-600 mt-2">Real feedback from gallery owners, artists, and curators using AiArtRevolutions</p>
        </div>

        <div className="grid gap-6 grid-cols-1 md:grid-cols-3">
          {testimonials.map((t, idx) => (
            <div key={t.id} className="bg-violet-50 rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center space-x-4 mb-4">
                <Avatar name={t.name} image={(t as any).image} bg={idx % 2 === 0 ? 'bg-violet-100' : 'bg-emerald-100'} />
                <div>
                  <div className="font-semibold text-gray-900">{t.name}</div>
                  <div className="text-xs text-gray-500">{t.role}</div>
                </div>
              </div>

              <p className="text-gray-700 text-sm leading-relaxed">“{t.quote}”</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
