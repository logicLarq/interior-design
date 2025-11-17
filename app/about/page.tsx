"use client";

import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Button from "@/components/Button";

export default function About() {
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
                        About Us
                    </motion.h1>
                    <motion.p
                        className="text-lg md:text-xl text-zinc-700 leading-relaxed"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        Crafting exceptional spaces that inspire and transform lives
                    </motion.p>
                </div>
            </section>

            {/* Our Story */}
            <section className="relative w-full bg-white px-4 md:px-8 py-16 md:py-24">
                <div className="mx-auto max-w-6xl">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 mb-6">Our Story</h2>
                            <p className="text-zinc-700 leading-relaxed mb-4">
                                Founded in 2010, we've been transforming spaces and exceeding expectations for over a decade. Our journey began with a simple belief: that great design has the power to enhance lives and create lasting impressions.
                            </p>
                            <p className="text-zinc-700 leading-relaxed mb-4">
                                What started as a small studio has grown into a full-service interior design firm, serving clients across the country. Our team of talented designers brings together diverse perspectives and expertise to create spaces that are both beautiful and functional.
                            </p>
                            <p className="text-zinc-700 leading-relaxed">
                                We believe in the power of collaboration, working closely with our clients to understand their vision and bring it to life with meticulous attention to detail.
                            </p>
                        </motion.div>
                        <motion.div
                            className="bg-zinc-200 rounded-2xl h-96 flex items-center justify-center"
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                        >
                            <p className="text-zinc-600">Our Story Image</p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Our Values */}
            <section className="relative w-full bg-amber-50 px-4 md:px-8 py-16 md:py-24">
                <div className="mx-auto max-w-6xl">
                    <motion.h2
                        className="text-3xl md:text-4xl font-bold text-zinc-900 mb-12 text-center"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        Our Values
                    </motion.h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                title: "Excellence",
                                description: "We strive for perfection in every project, ensuring the highest quality in design and execution."
                            },
                            {
                                title: "Innovation",
                                description: "We embrace creativity and stay ahead of design trends to deliver fresh, inspiring solutions."
                            },
                            {
                                title: "Integrity",
                                description: "We build trust through transparency, honesty, and commitment to our clients' best interests."
                            }
                        ].map((value, index) => (
                            <motion.div
                                key={index}
                                className="bg-white p-8 rounded-2xl shadow-sm"
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                viewport={{ once: true }}
                            >
                                <h3 className="text-xl font-bold text-zinc-900 mb-4">{value.title}</h3>
                                <p className="text-zinc-700 leading-relaxed">{value.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="relative w-full bg-white px-4 md:px-8 py-16 md:py-24">
                <div className="mx-auto max-w-6xl">
                    <motion.h2
                        className="text-3xl md:text-4xl font-bold text-zinc-900 mb-12 text-center"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        Meet Our Team
                    </motion.h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { name: "Sarah Johnson", role: "Lead Designer" },
                            { name: "Michael Chen", role: "Senior Designer" },
                            { name: "Emily Rodriguez", role: "Project Manager" }
                        ].map((member, index) => (
                            <motion.div
                                key={index}
                                className="text-center"
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                viewport={{ once: true }}
                            >
                                <div className="bg-zinc-200 rounded-2xl h-80 mb-6 flex items-center justify-center">
                                    <p className="text-zinc-600">Team Member Photo</p>
                                </div>
                                <h3 className="text-xl font-bold text-zinc-900 mb-2">{member.name}</h3>
                                <p className="text-zinc-700">{member.role}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="relative w-full bg-gradient-to-br from-zinc-50 to-white px-4 md:px-8 py-16 md:py-24">
                <div className="mx-auto max-w-4xl text-center">
                    <motion.h2
                        className="text-3xl md:text-4xl font-bold text-zinc-900 mb-6"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        Ready to Start Your Project?
                    </motion.h2>
                    <motion.p
                        className="text-lg text-zinc-700 mb-8"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        Let's create something extraordinary together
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