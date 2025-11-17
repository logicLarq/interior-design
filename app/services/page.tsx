"use client";

import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Button from "@/components/Button";

export default function Services() {
  const services = [
    {
      title: "Residential Design",
      description: "Transform your home into a personalized sanctuary with our comprehensive residential design services.",
      features: ["Space Planning", "Color Consultation", "Furniture Selection", "Custom Millwork"]
    },
    {
      title: "Commercial Design",
      description: "Create inspiring workspaces that enhance productivity and reflect your brand identity.",
      features: ["Office Design", "Retail Spaces", "Hospitality Design", "Brand Integration"]
    },
    {
      title: "Kitchen & Bath",
      description: "Reimagine your kitchen and bathroom spaces with functional elegance and timeless style.",
      features: ["Layout Optimization", "Fixture Selection", "Material Sourcing", "Lighting Design"]
    },
    {
      title: "Renovation & Remodeling",
      description: "Breathe new life into existing spaces with our expert renovation and remodeling services.",
      features: ["Structural Changes", "Material Upgrades", "Modern Updates", "Project Management"]
    },
    {
      title: "Furniture & Decor",
      description: "Curate the perfect pieces to complete your space with our furniture and decor services.",
      features: ["Custom Furniture", "Art Selection", "Textile Design", "Accessory Styling"]
    },
    {
      title: "Consultation Services",
      description: "Get expert guidance and direction for your design project with our consultation services.",
      features: ["Design Review", "Color Advice", "Space Planning", "Budget Planning"]
    }
  ];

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
            Our Services
          </motion.h1>
          <motion.p
            className="text-lg md:text-xl text-zinc-700 leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Comprehensive design solutions tailored to your unique vision
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="relative w-full bg-white px-4 md:px-8 py-16 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                className="bg-amber-50 p-8 rounded-2xl hover:shadow-lg transition-shadow"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <h3 className="text-2xl font-bold text-zinc-900 mb-4">{service.title}</h3>
                <p className="text-zinc-700 leading-relaxed mb-6">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-zinc-700">
                      <svg className="w-5 h-5 text-amber-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="relative w-full bg-amber-50 px-4 md:px-8 py-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-zinc-900 mb-12 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Our Process
          </motion.h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Consultation", description: "We meet to discuss your vision, needs, and budget" },
              { step: "02", title: "Design", description: "Our team creates detailed plans and 3D renderings" },
              { step: "03", title: "Execution", description: "We manage every detail of the implementation" },
              { step: "04", title: "Reveal", description: "Experience your transformed space come to life" }
            ].map((process, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="text-5xl font-bold text-amber-200 mb-4">{process.step}</div>
                <h3 className="text-xl font-bold text-zinc-900 mb-3">{process.title}</h3>
                <p className="text-zinc-700">{process.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative w-full bg-white px-4 md:px-8 py-16 md:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-zinc-900 mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Let's Bring Your Vision to Life
          </motion.h2>
          <motion.p
            className="text-lg text-zinc-700 mb-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Schedule a consultation to discuss your project
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <Button />
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
}