'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface FeaturedProduct {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  badge?: string;
  rating: number;
  reviews: number;
  category: string;
}

const featuredProducts: FeaturedProduct[] = [
  {
    id: '1',
    name: 'Royal Maroon Sherwani',
    price: 12999,
    originalPrice: 15999,
    image: 'https://images.pexels.com/photos/1670723/pexels-photo-1670723.jpeg?auto=compress&cs=tinysrgb&w=800&h=1200&fit=crop',
    badge: 'Bestseller',
    rating: 4.9,
    reviews: 156,
    category: 'Sherwanis'
  },
  {
    id: '2',
    name: 'Premium Wedding Suit',
    price: 18999,
    image: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=800&h=1200&fit=crop',
    badge: 'New',
    rating: 4.8,
    reviews: 89,
    category: 'Suits'
  },
  {
    id: '3',
    name: 'Designer Indo-Western',
    price: 8999,
    image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=800&h=1200&fit=crop',
    rating: 4.7,
    reviews: 124,
    category: 'Indo-Western'
  },
  {
    id: '4',
    name: 'Elegant Kurta Set',
    price: 4999,
    originalPrice: 6999,
    image: 'https://images.pexels.com/photos/1438081/pexels-photo-1438081.jpeg?auto=compress&cs=tinysrgb&w=800&h=1200&fit=crop',
    badge: 'Sale',
    rating: 4.6,
    reviews: 203,
    category: 'Kurta Sets'
  },
  {
    id: '5',
    name: 'Wedding Shoes & Mojaris',
    price: 3999,
    image: 'https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg?auto=compress&cs=tinysrgb&w=800&h=1200&fit=crop',
    badge: 'Popular',
    rating: 4.8,
    reviews: 178,
    category: 'Accessories'
  },
  {
    id: '6',
    name: 'Reception Blazer',
    price: 9999,
    image: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=800&h=1200&fit=crop',
    badge: 'Premium',
    rating: 4.9,
    reviews: 92,
    category: 'Blazers'
  },
  {
    id: '7',
    name: 'Designer Nehru Jacket',
    price: 6999,
    image: 'https://images.pexels.com/photos/1680172/pexels-photo-1680172.jpeg?auto=compress&cs=tinysrgb&w=800&h=1200&fit=crop',
    rating: 4.5,
    reviews: 134,
    category: 'Nehru Jackets'
  },
  {
    id: '8',
    name: 'Groom Jewelry Set',
    price: 2999,
    originalPrice: 3999,
    image: 'https://images.pexels.com/photos/1454627/pexels-photo-1454627.jpeg?auto=compress&cs=tinysrgb&w=800&h=1200&fit=crop',
    badge: 'Sale',
    rating: 4.7,
    reviews: 167,
    category: 'Accessories'
  }
];

const categories = ['All', 'Sherwanis', 'Suits', 'Indo-Western', 'Kurta Sets', 'Blazers', 'Nehru Jackets', 'Accessories'];

export default function FeaturedProducts() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [hoveredProduct, setHoveredProduct] = useState<string | null>(null);

  const filteredProducts = selectedCategory === 'All'
    ? featuredProducts
    : featuredProducts.filter(product => product.category === selectedCategory);

  const getBadgeStyle = (badge: string) => {
    switch (badge) {
      case 'Sale':
        return 'bg-red-500 text-white';
      case 'New':
        return 'bg-green-500 text-white';
      case 'Popular':
        return 'bg-blue-500 text-white';
      case 'Premium':
        return 'bg-purple-500 text-white';
      case 'Bestseller':
        return 'bg-amber-500 text-white';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <svg
        key={i}
        className={`w-4 h-4 ${i < Math.floor(rating) ? 'text-yellow-400' : 'text-gray-300'}`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ));
  };

  const formatPrice = (price: number) => {
    return `₹${price.toLocaleString('en-IN')}`;
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Featured Groom Wear
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Handpicked premium pieces for your special day. Each item crafted with attention to detail and finest materials
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-amber-600 text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:bg-amber-50 hover:text-amber-700 border border-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group relative bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100"
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
            >
              {/* Product Image */}
              <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-110"
                />

                {/* Badge */}
                {product.badge && (
                  <div className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold ${getBadgeStyle(product.badge)}`}>
                    {product.badge}
                  </div>
                )}

                {/* Wishlist Button */}
                <button
                  className={`absolute top-3 right-3 p-2 rounded-full bg-white shadow-md transition-all duration-300 ${
                    hoveredProduct === product.id ? 'scale-110' : 'scale-100'
                  }`}
                  aria-label="Add to wishlist"
                >
                  <svg className="w-5 h-5 text-gray-600 hover:text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </button>

                {/* Quick Actions Overlay */}
                <div className={`absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity duration-300 ${
                  hoveredProduct === product.id ? 'opacity-100' : 'opacity-0'
                }`}>
                  <div className="flex space-x-2">
                    <Link
                      href={`/products/${product.id}`}
                      className="px-4 py-2 bg-white text-gray-900 rounded-full font-medium hover:bg-gray-100 transition-colors text-sm"
                    >
                      Quick View
                    </Link>
                    <button className="px-4 py-2 bg-amber-600 text-white rounded-full font-medium hover:bg-amber-700 transition-colors text-sm">
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-6">
                <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-amber-700 transition-colors line-clamp-2">
                  {product.name}
                </h3>

                {/* Rating */}
                <div className="flex items-center space-x-2 mb-3">
                  <div className="flex">
                    {renderStars(product.rating)}
                  </div>
                  <span className="text-sm text-gray-500">
                    {product.rating} ({product.reviews})
                  </span>
                </div>

                {/* Price */}
                <div className="flex items-center space-x-2">
                  <span className="text-lg font-bold text-gray-900">
                    {formatPrice(product.price)}
                  </span>
                  {product.originalPrice && (
                    <span className="text-sm text-gray-500 line-through">
                      {formatPrice(product.originalPrice)}
                    </span>
                  )}
                  {product.originalPrice && (
                    <span className="text-sm text-red-500 font-semibold">
                      {Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Link
            href="/products"
            className="inline-flex items-center px-8 py-3 bg-amber-600 text-white font-semibold rounded-full hover:bg-amber-700 transition-all duration-300 group"
          >
            View All Products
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