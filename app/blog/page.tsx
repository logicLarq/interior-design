"use client";

import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Blog() {
  const blogPosts = [
    {
      title: "10 Interior Design Trends for 2024",
      excerpt: "Discover the latest trends shaping the world of interior design this year, from sustainable materials to bold color choices.",
      date: "March 15, 2024",
      category: "Trends",
      readTime: "5 min read"
    },
    {
      title: "How to Choose the Perfect Color Palette",
      excerpt: "Learn the art of selecting colors that complement your space and reflect your personal style with our expert guide.",
      date: "March 10, 2024",
      category: "Tips & Tricks",
      readTime: "7 min read"
    },
    {
      title: "Maximizing Small Spaces: Design Solutions",
      excerpt: "Transform compact areas into functional and beautiful spaces with these clever design strategies and space-saving ideas.",
      date: "March 5, 2024",
      category: "Space Planning",
      readTime: "6 min read"
    },
    {
      title: "The Art of Mixing Textures in Interior Design",
      excerpt: "Create depth and visual interest in your home by mastering the technique of combining different textures and materials.",
      date: "February 28, 2024",
      category: "Design Basics",
      readTime: "4 min read"
    },
    {
      title: "Sustainable Design: Eco-Friendly Choices",
      excerpt: "Explore how to create beautiful spaces while making environmentally conscious decisions for a greener future.",
      date: "February 20, 2024",
      category: "Sustainability",
      readTime: "8 min read"
    },
    {
      title: "Lighting Design: Illuminating Your Space",
      excerpt: "Understand the importance of lighting in interior design and learn how to layer light for the perfect ambiance.",
      date: "February 15, 2024",
      category: "Lighting",
      readTime: "6 min read"
    }
  ];

  const categories = ["All", "Trends", "Tips & Tricks", "Space Planning", "Design Basics", "Sustainability", "Lighting"];

  return (
    <>
      <Header />
      
      {/* Hero Section */}
      <section className="relative min-h-[60vh] w-full bg-gradient-to-br from-amber-50 to-white flex items-center justify-center px-4 md:px-8 py-20 md:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <motion.h1
            className="text-4xl md:text-6xl font-bold text-zinc-900 mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Design Insights
          </motion.h1>
          <motion.p
            className="text-lg md:text-xl text-zinc-700 leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Inspiration, tips, and trends from the world of interior design
          </motion.p>
        </div>
      </section>

      {/* Categories */}
      <section className="relative w-full bg-white px-4 md:px-8 py-8 border-b border-zinc-200">
        <div className="mx-auto max-w-7xl">
          <motion.div
            className="flex flex-wrap gap-3 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {categories.map((category, index) => (
              <button
                key={index}
                className={`px-6 py-2 rounded-full transition-colors ${
                  index === 0
                    ? "bg-zinc-900 text-white"
                    : "bg-amber-50 text-zinc-900 hover:bg-amber-100"
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="relative w-full bg-white px-4 md:px-8 py-16 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <motion.article
                key={index}
                className="bg-white border border-zinc-200 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                {/* Featured Image Placeholder */}
                <div className="bg-zinc-200 h-48 flex items-center justify-center">
                  <p className="text-zinc-600">Blog Post Image</p>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-semibold text-amber-700 bg-amber-50 px-3 py-1 rounded-full">
                      {post.category}
                    </span>
                    <span className="text-xs text-zinc-500">{post.readTime}</span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-zinc-900 mb-3 hover:text-amber-700 transition-colors">
                    {post.title}
                  </h3>
                  
                  <p className="text-zinc-700 leading-relaxed mb-4">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-zinc-500">{post.date}</span>
                    <button className="text-amber-700 font-semibold hover:text-amber-800 transition-colors flex items-center gap-1">
                      Read More
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Pagination */}
          <motion.div
            className="flex justify-center gap-2 mt-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <button className="w-10 h-10 rounded-lg bg-zinc-900 text-white flex items-center justify-center hover:bg-zinc-800 transition-colors">
              1
            </button>
            <button className="w-10 h-10 rounded-lg bg-amber-50 text-zinc-900 flex items-center justify-center hover:bg-amber-100 transition-colors">
              2
            </button>
            <button className="w-10 h-10 rounded-lg bg-amber-50 text-zinc-900 flex items-center justify-center hover:bg-amber-100 transition-colors">
              3
            </button>
            <button className="w-10 h-10 rounded-lg bg-amber-50 text-zinc-900 flex items-center justify-center hover:bg-amber-100 transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </motion.div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="relative w-full bg-amber-50 px-4 md:px-8 py-16 md:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-zinc-900 mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Subscribe to Our Newsletter
          </motion.h2>
          <motion.p
            className="text-lg text-zinc-700 mb-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Get the latest design tips, trends, and inspiration delivered to your inbox
          </motion.p>
          <motion.form
            className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-lg border border-zinc-300 focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none"
            />
            <button
              type="submit"
              className="px-8 py-4 bg-zinc-900 text-white rounded-lg font-semibold hover:bg-zinc-800 transition-colors"
            >
              Subscribe
            </button>
          </motion.form>
        </div>
      </section>

      <Footer />
    </>
  );
}