'use client';

import { useState, useRef, useEffect } from 'react';

interface Feature {
  id: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  stats: string;
  color: string;
}

interface Statistic {
  value: string;
  label: string;
  prefix?: string;
  suffix?: string;
  color: string;
}

const features: Feature[] = [
  {
    id: '1',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4-8-4m16 0v10l-8 4-8-4V7" />
      </svg>
    ),
    title: 'Free Worldwide Shipping',
    description: 'Enjoy free shipping on all orders over $75. Fast and reliable delivery to your doorstep.',
    stats: '195+ Countries',
    color: 'from-blue-500 to-blue-600'
  },
  {
    id: '2',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.031 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: 'Quality Guarantee',
    description: 'Premium materials and craftsmanship. 30-day return policy if you are not completely satisfied.',
    stats: '99.8% Satisfaction',
    color: 'from-green-500 to-green-600'
  },
  {
    id: '3',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: '24/7 Customer Support',
    description: 'Our dedicated support team is here to help you anytime. Live chat, email, and phone support available.',
    stats: '<2min Response',
    color: 'from-purple-500 to-purple-600'
  },
  {
    id: '4',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    title: 'Sustainable Fashion',
    description: 'Eco-friendly materials and ethical manufacturing. Join us in creating a more sustainable future.',
    stats: 'Carbon Neutral',
    color: 'from-emerald-500 to-emerald-600'
  }
];

const statistics: Statistic[] = [
  {
    value: '250000',
    label: 'Happy Customers',
    suffix: '+',
    color: 'from-blue-400 to-blue-600'
  },
  {
    value: '500',
    label: 'Products Available',
    suffix: '+',
    color: 'from-green-400 to-green-600'
  },
  {
    value: '15',
    label: 'Years Experience',
    suffix: '+',
    color: 'from-purple-400 to-purple-600'
  },
  {
    value: '98.5',
    label: 'Customer Satisfaction',
    suffix: '%',
    color: 'from-pink-400 to-pink-600'
  }
];

const CountUp = ({ end, duration = 2000 }: { end: number; duration?: number }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(end * easeOutQuart));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [isVisible, end, duration]);

  return <div ref={ref}>{count.toLocaleString()}</div>;
};

export default function Features() {
  const [hoveredFeature, setHoveredFeature] = useState<string | null>(null);

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Why Choose Us
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We're committed to providing you with the best shopping experience and highest quality products
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {features.map((feature) => (
            <div
              key={feature.id}
              className="group relative bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100"
              onMouseEnter={() => setHoveredFeature(feature.id)}
              onMouseLeave={() => setHoveredFeature(null)}
            >
              {/* Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300 rounded-2xl`} />

              {/* Icon */}
              <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${feature.color} text-white rounded-xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                {feature.icon}
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-gray-700 transition-colors">
                {feature.title}
              </h3>

              <p className="text-gray-600 mb-4 leading-relaxed">
                {feature.description}
              </p>

              {/* Stats */}
              <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-gradient-to-r ${feature.color} text-white`}>
                {feature.stats}
              </div>

              {/* Hover Effect Arrow */}
              <div className={`absolute bottom-6 right-6 transform transition-all duration-300 ${
                hoveredFeature === feature.id ? 'translate-x-0 opacity-100' : 'translate-x-2 opacity-0'
              }`}>
                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </div>
            </div>
          ))}
        </div>

        {/* Statistics Section */}
        <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl p-12 relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-5">
            <svg className="w-full h-full" viewBox="0 0 100 100" fill="none">
              <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5"/>
              </pattern>
              <rect width="100" height="100" fill="url(#grid)" />
            </svg>
          </div>

          <div className="relative">
            <div className="text-center mb-12">
              <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Trusted by Thousands
              </h3>
              <p className="text-gray-600 text-lg">
                Join our growing community of fashion enthusiasts worldwide
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {statistics.map((stat, index) => (
                <div key={index} className="text-center group">
                  <div className={`inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br ${stat.color} rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <div className="text-3xl font-bold text-white">
                      <CountUp end={parseFloat(stat.value)} />
                      {stat.suffix}
                    </div>
                  </div>
                  <div className="text-lg font-semibold text-gray-900 mb-1">
                    {stat.prefix}
                    <CountUp end={parseFloat(stat.value)} />
                    {stat.suffix}
                  </div>
                  <div className="text-gray-600">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 text-center">
          <p className="text-gray-500 mb-8">Trusted by leading companies and thousands of customers worldwide</p>
          <div className="flex flex-wrap justify-center items-center space-x-8 opacity-60">
            {[
              'SSL Secured',
              'Money Back Guarantee',
              'Fast Shipping',
              'Award Winner',
              'Customer Approved'
            ].map((trust, index) => (
              <div key={index} className="flex items-center space-x-2 mb-4">
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="text-gray-700 font-medium">{trust}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}