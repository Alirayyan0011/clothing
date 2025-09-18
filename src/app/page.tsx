import Navbar from '../components/website/global/navbar/Navbar';
import Footer from '../components/website/global/footer/Footer';
import Hero from '../components/website/homepage/Hero';
import FeaturedProducts from '../components/website/homepage/Features';
import Categories from '../components/website/homepage/Categories';
import Features from '../components/website/homepage/Features';
import Testimonials from '../components/website/homepage/Testimonials';
import Newsletter from '../components/website/homepage/Newsletter';

export default function Home() {
  return (
    <>
      {/* Navigation */}
      <Navbar />

      {/* Main Content */}
      <main className="min-h-screen pt-16 lg:pt-20">
        {/* Hero Section */}
        <Hero />

        {/* Categories Section */}
        <Categories />

        {/* Featured Products Section */}
        <FeaturedProducts />

        {/* Features Section */}
        <Features />

        {/* Testimonials Section */}
        <Testimonials />

        {/* Newsletter Section */}
        <Newsletter />
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}
