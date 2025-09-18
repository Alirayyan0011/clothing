'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
  itemCount: number;
  description: string;
  color: string;
}

const categories: Category[] = [
  {
    id: '1',
    name: "Premium Sherwanis",
    slug: 'sherwanis',
    image: 'https://images.pexels.com/photos/1670723/pexels-photo-1670723.jpeg?auto=compress&cs=tinysrgb&w=800&h=1200&fit=crop',
    itemCount: 85,
    description: 'Traditional wedding sherwanis with intricate embroidery',
    color: 'from-amber-600 to-amber-800'
  },
  {
    id: '2',
    name: "Wedding Suits",
    slug: 'suits',
    image: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=800&h=1200&fit=crop',
    itemCount: 67,
    description: 'Designer suits for the modern groom',
    color: 'from-gray-700 to-gray-900'
  },
  {
    id: '3',
    name: 'Indo-Western',
    slug: 'indo-western',
    image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=800&h=1200&fit=crop',
    itemCount: 45,
    description: 'Fusion wear for contemporary ceremonies',
    color: 'from-blue-600 to-blue-800'
  },
  {
    id: '4',
    name: 'Kurta Sets',
    slug: 'kurta-sets',
    image: 'https://images.pexels.com/photos/1438081/pexels-photo-1438081.jpeg?auto=compress&cs=tinysrgb&w=800&h=1200&fit=crop',
    itemCount: 78,
    description: 'Elegant kurta pajama for all occasions',
    color: 'from-green-600 to-green-800'
  },
  {
    id: '5',
    name: 'Groom Accessories',
    slug: 'accessories',
    image: 'https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg?auto=compress&cs=tinysrgb&w=800&h=1200&fit=crop',
    itemCount: 156,
    description: 'Jewelry, shoes, and wedding essentials',
    color: 'from-purple-600 to-purple-800'
  },
  {
    id: '6',
    name: 'Reception Wear',
    slug: 'reception',
    image: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=800&h=1200&fit=crop',
    itemCount: 92,
    description: 'Stylish outfits for reception parties',
    color: 'from-red-600 to-red-800'
  }
];

export default function Categories() {
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Groom Wear Collections
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            From traditional sherwanis to modern suits, find the perfect outfit for every wedding celebration
          </p>
        </div>

        {/* Main Categories Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Large Featured Category */}
          <div className="lg:col-span-2 lg:row-span-2">
            <Link
              href={`/products?category=${categories[0].slug}`}
              className="group relative block h-full min-h-[400px] lg:min-h-[600px] rounded-3xl overflow-hidden"
              onMouseEnter={() => setHoveredCategory(categories[0].id)}
              onMouseLeave={() => setHoveredCategory(null)}
            >
              <Image
                src={categories[0].image}
                alt={categories[0].name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />

              <div className={`absolute inset-0 bg-gradient-to-br ${categories[0].color} opacity-70 group-hover:opacity-60 transition-opacity duration-300`} />

              <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
                <div className={`transform transition-all duration-500 ${
                  hoveredCategory === categories[0].id ? 'translate-y-0' : 'translate-y-4'
                }`}>
                  <h3 className="text-3xl md:text-4xl font-bold mb-3">
                    {categories[0].name}
                  </h3>
                  <p className="text-lg mb-4 opacity-90">
                    {categories[0].description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-semibold">
                      {categories[0].itemCount} items
                    </span>
                    <div className="flex items-center bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 group-hover:bg-white/30 transition-colors">
                      <span className="mr-2">Shop Now</span>
                      <svg
                        className="w-5 h-5 transform group-hover:translate-x-1 transition-transform"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </div>

          {/* Right Side Categories */}
          <div className="space-y-8">
            {categories.slice(1, 3).map((category, index) => (
              <Link
                key={category.id}
                href={`/products?category=${category.slug}`}
                className="group relative block h-64 rounded-2xl overflow-hidden"
                onMouseEnter={() => setHoveredCategory(category.id)}
                onMouseLeave={() => setHoveredCategory(null)}
              >
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />

                <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-70 group-hover:opacity-60 transition-opacity duration-300`} />

                <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
                  <h3 className="text-xl font-bold mb-2">
                    {category.name}
                  </h3>
                  <p className="text-sm mb-3 opacity-90">
                    {category.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">
                      {category.itemCount} items
                    </span>
                    <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:bg-white/30 transition-colors">
                      <svg
                        className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom Categories Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.slice(3).map((category) => (
            <Link
              key={category.id}
              href={`/products?category=${category.slug}`}
              className="group relative block h-80 rounded-2xl overflow-hidden"
              onMouseEnter={() => setHoveredCategory(category.id)}
              onMouseLeave={() => setHoveredCategory(null)}
            >
              <Image
                src={category.image}
                alt={category.name}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />

              <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-70 group-hover:opacity-60 transition-opacity duration-300`} />

              {/* Floating Card */}
              <div className={`absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-sm rounded-xl p-4 transform transition-all duration-300 ${
                hoveredCategory === category.id ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-95'
              }`}>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {category.name}
                </h3>
                <p className="text-gray-600 text-sm mb-3">
                  {category.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700 font-medium">
                    {category.itemCount} items
                  </span>
                  <div className="flex items-center text-gray-900 font-semibold group-hover:text-gray-700">
                    <span className="mr-2">Explore</span>
                    <svg
                      className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* View All Categories */}
        <div className="text-center mt-12">
          <Link
            href="/categories"
            className="inline-flex items-center px-8 py-3 bg-gray-900 text-white font-semibold rounded-full hover:bg-gray-800 transition-all duration-300 group"
          >
            View All Categories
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
    </section>
  );
}