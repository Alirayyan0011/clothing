'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  text: string;
  product: string;
  verified: boolean;
}

const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    role: 'Fashion Blogger',
    avatar: '/images/avatars/sarah.jpg',
    rating: 5,
    text: "Amazing quality and style! I've ordered multiple items and each one exceeded my expectations. The fabric is incredibly soft and the fit is perfect. Highly recommend!",
    product: 'Premium Cotton T-Shirt',
    verified: true
  },
  {
    id: '2',
    name: 'Michael Chen',
    role: 'Marketing Director',
    avatar: '/images/avatars/michael.jpg',
    rating: 5,
    text: "Fast shipping and excellent customer service. The clothes are exactly as described and the quality is outstanding. Will definitely be a repeat customer!",
    product: 'Classic Denim Jacket',
    verified: true
  },
  {
    id: '3',
    name: 'Emma Davis',
    role: 'Graphic Designer',
    avatar: '/images/avatars/emma.jpg',
    rating: 5,
    text: "Love the unique designs and sustainable approach. Every piece I've bought has become a staple in my wardrobe. The attention to detail is remarkable.",
    product: 'Elegant Summer Dress',
    verified: true
  },
  {
    id: '4',
    name: 'James Wilson',
    role: 'Software Engineer',
    avatar: '/images/avatars/james.jpg',
    rating: 4,
    text: "Great value for money. The sizing chart is accurate and the clothes are comfortable for everyday wear. Customer support was very helpful with my questions.",
    product: 'Comfortable Joggers',
    verified: true
  },
  {
    id: '5',
    name: 'Lisa Rodriguez',
    role: 'Content Creator',
    avatar: '/images/avatars/lisa.jpg',
    rating: 5,
    text: "Obsessed with their collection! The photos don't do justice to how beautiful the clothes are in person. Perfect for both casual and professional settings.",
    product: 'Stylish Sneakers',
    verified: true
  },
  {
    id: '6',
    name: 'David Kim',
    role: 'Photographer',
    avatar: '/images/avatars/david.jpg',
    rating: 5,
    text: "Exceptional quality and trendy designs. I get compliments every time I wear their pieces. The return policy is also very customer-friendly.",
    product: 'Leather Handbag',
    verified: true
  }
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [visibleTestimonials, setVisibleTestimonials] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setVisibleTestimonials(1);
      } else if (window.innerWidth < 1024) {
        setVisibleTestimonials(2);
      } else {
        setVisibleTestimonials(3);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % (testimonials.length - visibleTestimonials + 1));
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, visibleTestimonials]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 5000);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <svg
        key={i}
        className={`w-5 h-5 ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ));
  };

  return (
    <section className="py-16 bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-blue-100 text-blue-800 rounded-full px-4 py-2 mb-4">
            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
            </svg>
            <span className="text-sm font-semibold">Customer Reviews</span>
          </div>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            What Our Customers Say
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our amazing customers have to say about their experience
          </p>

          {/* Overall Rating */}
          <div className="flex items-center justify-center mt-8 space-x-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-gray-900">4.8</div>
              <div className="flex justify-center mb-2">
                {renderStars(5)}
              </div>
              <div className="text-sm text-gray-600">Average Rating</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-gray-900">2,847</div>
              <div className="text-sm text-gray-600 mt-2">Happy Customers</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-gray-900">98%</div>
              <div className="text-sm text-gray-600 mt-2">Satisfaction Rate</div>
            </div>
          </div>
        </div>

        {/* Testimonials Carousel */}
        <div className="relative overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * (100 / visibleTestimonials)}%)` }}
          >
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="flex-shrink-0 px-4"
                style={{ width: `${100 / visibleTestimonials}%` }}
              >
                <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-8 h-full">
                  {/* Rating */}
                  <div className="flex items-center mb-4">
                    {renderStars(testimonial.rating)}
                    {testimonial.verified && (
                      <div className="ml-3 flex items-center text-green-600">
                        <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span className="text-xs font-medium">Verified</span>
                      </div>
                    )}
                  </div>

                  {/* Quote */}
                  <blockquote className="text-gray-700 text-lg leading-relaxed mb-6">
                    "{testimonial.text}"
                  </blockquote>

                  {/* Product */}
                  <div className="text-sm text-gray-500 mb-6 bg-gray-50 rounded-lg px-3 py-2 inline-block">
                    <span className="font-medium">Purchased: </span>
                    {testimonial.product}
                  </div>

                  {/* Customer Info */}
                  <div className="flex items-center">
                    <div className="relative w-12 h-12 mr-4">
                      <Image
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        fill
                        className="object-cover rounded-full"
                      />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                      <p className="text-gray-600 text-sm">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Dots */}
        <div className="flex justify-center space-x-2 mt-12">
          {Array.from({ length: testimonials.length - visibleTestimonials + 1 }, (_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? 'bg-gray-900 scale-125'
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
              aria-label={`Go to testimonial slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Trust Badges */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 items-center opacity-60">
          {[
            { name: 'Trustpilot', rating: '4.8/5' },
            { name: 'Google Reviews', rating: '4.9/5' },
            { name: 'Shoppers Approved', rating: '4.7/5' },
            { name: 'Better Business Bureau', rating: 'A+' }
          ].map((badge, index) => (
            <div key={index} className="text-center">
              <div className="text-2xl font-bold text-gray-700 mb-1">{badge.rating}</div>
              <div className="text-sm text-gray-500">{badge.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}