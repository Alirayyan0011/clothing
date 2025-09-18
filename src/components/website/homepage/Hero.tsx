'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface HeroSlide {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  ctaText: string;
  ctaLink: string;
  image: string;
  bgColor: string;
}

const heroSlides: HeroSlide[] = [
  {
    id: 1,
    title: "Your Perfect Wedding Day Awaits",
    subtitle: "Premium Groom Wear",
    description: "Make your special day unforgettable with our exquisite collection of sherwanis, suits, and traditional wear designed for the modern groom.",
    ctaText: "Explore Collection",
    ctaLink: "/products",
    image: "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1280&fit=crop",
    bgColor: "from-amber-600 to-amber-800"
  },
  {
    id: 2,
    title: "Regal Sherwanis",
    subtitle: "Traditional Elegance",
    description: "Embrace tradition with our handcrafted sherwanis. Each piece tells a story of heritage, crafted with the finest fabrics and intricate embroidery.",
    ctaText: "Shop Sherwanis",
    ctaLink: "/products?category=sherwanis",
    image: "https://images.pexels.com/photos/1670723/pexels-photo-1670723.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1280&fit=crop",
    bgColor: "from-red-600 to-red-800"
  },
  {
    id: 3,
    title: "Designer Suits",
    subtitle: "Modern Sophistication",
    description: "Step into elegance with our premium wedding suits. Tailored to perfection for the contemporary groom who values style and comfort.",
    ctaText: "View Suits",
    ctaLink: "/products?category=suits",
    image: "https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1280&fit=crop",
    bgColor: "from-gray-700 to-gray-900"
  }
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 3000);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  return (
    <section className="relative h-screen overflow-hidden bg-gray-900">
      {/* Background Slides */}
      <div className="absolute inset-0">
        {heroSlides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className={`absolute inset-0 bg-gradient-to-r ${slide.bgColor} opacity-80`} />
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              className="object-cover"
              priority={index === 0}
            />
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 flex h-full items-center">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            <div className="overflow-hidden">
              <h3
                key={`subtitle-${currentSlide}`}
                className="text-lg md:text-xl font-medium text-white/90 mb-2 animate-slide-up"
              >
                {heroSlides[currentSlide].subtitle}
              </h3>
            </div>

            <div className="overflow-hidden">
              <h1
                key={`title-${currentSlide}`}
                className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight animate-slide-up animation-delay-200"
              >
                {heroSlides[currentSlide].title}
              </h1>
            </div>

            <div className="overflow-hidden">
              <p
                key={`desc-${currentSlide}`}
                className="text-lg md:text-xl text-white/80 mb-8 max-w-2xl leading-relaxed animate-slide-up animation-delay-400"
              >
                {heroSlides[currentSlide].description}
              </p>
            </div>

            <div className="overflow-hidden">
              <div className="animate-slide-up animation-delay-600">
                <Link
                  href={heroSlides[currentSlide].ctaLink}
                  className="inline-flex items-center px-8 py-4 bg-white text-gray-900 font-semibold text-lg rounded-full hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 hover:shadow-xl group"
                >
                  {heroSlides[currentSlide].ctaText}
                  <svg
                    className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-6 top-1/2 -translate-y-1/2 z-20 p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-all duration-300 group"
        aria-label="Previous slide"
      >
        <svg className="w-6 h-6 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-6 top-1/2 -translate-y-1/2 z-20 p-3 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-all duration-300 group"
        aria-label="Next slide"
      >
        <svg className="w-6 h-6 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex space-x-3">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? 'bg-white scale-125'
                : 'bg-white/40 hover:bg-white/60'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 right-8 z-20 text-white animate-bounce">
        <div className="flex flex-col items-center space-y-2">
          <span className="text-sm font-medium">Scroll</span>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
}