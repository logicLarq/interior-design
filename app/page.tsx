"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import Header from "@/components/Header";
import Button from "@/components/Button";
import ImageCarousel from "@/components/ImageCarousel";
import CircularGallery from "@/components/CircularGallery";
import ScrollVelocity from "@/components/ScrollVelocity";
import Footer from "@/components/Footer";

export default function Home() {
  const [isVideoMinimized, setIsVideoMinimized] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [showCarousel, setShowCarousel] = useState(false);
  const [windowHeight, setWindowHeight] = useState(0);

  // Scroll-based fade effect
  const { scrollY } = useScroll();

  // Services section fade effect - starts fading when services section comes into view
  const servicesFadeOpacity = useTransform(
    scrollY,
    [windowHeight * 1.3, windowHeight * 2.5],
    [0, 0.6]
  );

  useEffect(() => {
    setWindowHeight(window.innerHeight);
  }, []);

  // Array of images from hero-images folder
  const heroImages = [
    "/hero-images/image3.png",
    "/hero-images/image3.png",
    "/hero-images/image3.png",
    "/hero-images/image3.png",
    "/hero-images/image3.png",
    "/hero-images/image3.png",

  ];

  const handleVideoEnd = () => {
    setIsVideoMinimized(true);
    setShowCarousel(true);
  };

  const handleSkipVideo = () => {
    setIsVideoMinimized(true);
    setShowCarousel(true);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (isVideoMinimized && window.scrollY > 50) {
        setHasScrolled(true);
      } else if (window.scrollY <= 50) {
        setHasScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isVideoMinimized]);

  return (
    <>

      {/* Fixed Header - stays throughout entire page */}
      <AnimatePresence>
        {isVideoMinimized && <Header />}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative h-[130vh] w-full">
        <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
          <motion.div
            className="absolute"
            initial={{ width: "100vw", height: "100vh", borderRadius: "0px", x: "0%", y: "0%" }}
            animate={
              !isVideoMinimized
                ? {
                  width: "100vw",
                  height: "100vh",
                  borderRadius: "0px",
                  x: "0%",
                  y: "0%",
                  transition: { duration: 1, ease: "easeInOut" },
                }
                : hasScrolled
                  ? {
                    width: window.innerWidth < 768 ? "90vw" : "45vw",
                    height: window.innerWidth < 768 ? "50vh" : "70vh",
                    borderRadius: window.innerWidth < 768 ? "16px" : "24px",
                    x: window.innerWidth < 768 ? "0%" : "-45%",
                    y: window.innerWidth < 768 ? "-25%" : "0%",
                    transition: { duration: 0.8, ease: [0.43, 0.13, 0.23, 0.96] },
                  }
                  : {
                    width: window.innerWidth < 768 ? "95vw" : "70vw",
                    height: window.innerWidth < 768 ? "55vh" : "60vh",
                    borderRadius: window.innerWidth < 768 ? "16px" : "24px",
                    x: "0%",
                    y: "0%",
                    transition: { duration: 1, ease: "easeInOut" },
                  }
            }
          >
            {!showCarousel ? (
              <>
                <motion.video
                  className="h-full w-full object-cover"
                  style={{ borderRadius: "inherit" }}
                  src="/vidoes/home-int.mp4"
                  autoPlay
                  muted
                  playsInline
                  onEnded={handleVideoEnd}
                />
                {/* Skip Button */}
                <AnimatePresence>
                  {!isVideoMinimized && (
                    <motion.button
                      className="absolute bottom-4 right-4 md:bottom-8 md:right-8 z-20 bg-white/90 backdrop-blur-sm text-zinc-900 px-4 py-2 md:px-6 md:py-3 rounded-full font-semibold text-sm md:text-base hover:bg-white transition-colors shadow-lg flex items-center gap-2"
                      onClick={handleSkipVideo}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 20 }}
                      transition={{ duration: 0.3, delay: 1 }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Skip
                      <svg
                        className="w-4 h-4 md:w-5 md:h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 5l7 7-7 7M5 5l7 7-7 7"
                        />
                      </svg>
                    </motion.button>
                  )}
                </AnimatePresence>
              </>
            ) : (
              <div className="h-full w-full" style={{ borderRadius: "inherit", overflow: "hidden" }}>
                <ImageCarousel images={heroImages} interval={3000} />
              </div>
            )}
          </motion.div>

          <AnimatePresence>
            {isVideoMinimized && hasScrolled && (
              <motion.div
                className="absolute md:right-0 md:w-1/2 w-full bottom-0 md:bottom-auto flex h-full md:h-full items-center justify-center px-4 md:px-12"
                initial={{ opacity: 0, x: window.innerWidth < 768 ? 0 : 100, y: window.innerWidth < 768 ? 100 : 0 }}
                animate={{ opacity: 1, x: 0, y: window.innerWidth < 768 ? "25%" : 0 }}
                exit={{ opacity: 0, x: window.innerWidth < 768 ? 0 : 100, y: window.innerWidth < 768 ? 100 : 0 }}
                transition={{ duration: 0.8, ease: [0.43, 0.13, 0.23, 0.96] }}
              >
                <div className="flex flex-col items-start gap-4 md:gap-8 max-w-xl bg-white/90 md:bg-transparent backdrop-blur-sm md:backdrop-blur-none p-6 md:p-0 rounded-2xl md:rounded-none">
                  <motion.h1
                    className="text-3xl md:text-5xl font-bold text-zinc-900 leading-tight"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                  >
                    Transform Your Space
                  </motion.h1>
                  <motion.p
                    className="text-sm md:text-lg text-zinc-700 leading-relaxed"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                  >
                    Discover premium interior design solutions that blend luxury with functionality.
                    Our expert team brings your vision to life with meticulous attention to detail.
                  </motion.p>
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                  >
                    <Button />
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Services Section */}
      <section className="relative min-h-screen w-full bg-amber-50 px-4 md:px-8 py-8 md:py-16">
        {/* Dark fade overlay for services section */}
        <motion.div
          className="absolute inset-0 bg-black pointer-events-none z-10"
          style={{ opacity: servicesFadeOpacity }}
        />
        <div className="mx-auto max-w-7xl relative z-20">


          {/* Circular Gallery */}
          <motion.div
            className="w-full h-[400px] md:h-[600px]"
            style={{ position: 'relative' }}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <CircularGallery
              bend={typeof window !== 'undefined' && window.innerWidth < 768 ? 1.5 : 3}
              textColor="#a55e06ff"
              borderRadius={0.05}
              scrollEase={0.02}
              items={[
                { image: "/hero-images/image3.png", text: "Living Spaces" },
                { image: "/hero-images/image3.png", text: "Kitchen Design" },
                { image: "/hero-images/image3.png", text: "Bedroom Styling" },
                { image: "/hero-images/image3.png", text: "Office Interiors" },
                { image: "/hero-images/image3.png", text: "Bathroom Design" },
                { image: "/hero-images/image3.png", text: "Outdoor Spaces" }
              ]}
            />
          </motion.div>
          <motion.h2
            className="text-2xl md:text-4xl font-bold text-black mb-4 md:mb-8 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Our Services
          </motion.h2>
          <motion.p
            className="text-base md:text-lg text-zinc-700 text-center mb-8 md:mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Explore our comprehensive interior design solutions through our interactive gallery
          </motion.p>
        </div>
      </section>

      {/* Inspiring Content Section */}
      <section className="relative w-full bg-transparent  px-4 md:px-8 py-16 md:py-24">
        <div className="mx-auto max-w-6xl ">
          <motion.div
            className="text-center mb-12 md:mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <motion.h2
              className="text-3xl md:text-5xl font-bold text-zinc-900 mb-6 leading-tight"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
            >
              Your Dream Space Awaits
            </motion.h2>
            <motion.p
              className="text-lg md:text-xl text-zinc-600 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              Every great transformation begins with a single vision. Let us help you turn your space into a reflection of your dreams, where every corner tells your story and every detail inspires your daily life.
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 md:gap-12">
            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <div className="w-16 h-16 bg-zinc-900 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-zinc-900 mb-4">Ignite Your Creativity</h3>
              <p className="text-zinc-600 leading-relaxed">
                "Design is not just what it looks like and feels like. Design is how it works." Let your imagination run wild as we craft spaces that function beautifully and inspire endlessly.
              </p>
            </motion.div>

            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <div className="w-16 h-16 bg-zinc-900 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-zinc-900 mb-4">Create with Passion</h3>
              <p className="text-zinc-600 leading-relaxed">
                Every space has a soul waiting to be discovered. We believe in creating environments that don't just look stunning, but feel like home from the very first moment you step inside.
              </p>
            </motion.div>

            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="w-16 h-16 bg-zinc-900 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-zinc-900 mb-4">Embrace Your Vision</h3>
              <p className="text-zinc-600 leading-relaxed">
                Your vision is unique, and so should be your space. We're here to listen, understand, and transform your ideas into reality, creating spaces that celebrate who you are and who you're becoming.
              </p>
            </motion.div>
          </div>

          {/* Scroll Velocity Section */}
          <motion.div
            className="my-16 md:my-24 -mx-4 md:-mx-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <ScrollVelocity
              texts={[
                'Transform Your Space',
                'Luxury Design'
              ]}
              velocity={50}
              className="text-zinc-900"
            />
          </motion.div>

          <motion.div
            className="text-center mt-16 md:mt-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            viewport={{ once: true }}
          >
            <blockquote className="text-2xl md:text-3xl font-light text-zinc-700 italic mb-6 leading-relaxed">
              "The details are not the details. They make the design."
            </blockquote>
            <p className="text-zinc-500 text-lg">— Charles Eames</p>

            <motion.div
              className="mt-12"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              viewport={{ once: true }}
            >
              <p className="text-xl md:text-2xl font-semibold text-zinc-900 mb-4">
                Ready to Begin Your Transformation?
              </p>
              <p className="text-lg text-zinc-600 mb-8 max-w-2xl mx-auto">
                Every masterpiece starts with a conversation. Let's discuss your vision and create something extraordinary together.
              </p>
              <Button />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </>
  );
}

