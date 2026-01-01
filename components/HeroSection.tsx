'use client'
import { motion } from 'framer-motion'
import Link from 'next/link'

export default function HeroSection() {
    return (
        <section className="gradient-hero text-white pt-32 pb-24 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
                {/* Background Pattern */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_50%_at_50%_-10%,rgba(120,119,198,0.3),rgba(255,255,255,0))]" />

                <div className="relative grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="lg:pr-12"
                    >
                        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6">
                            A smarter way to
                            <span className="block text-gold-400">invest with experts</span>
                            who understand you.
                        </h1>
                        <p className="text-xl md:text-2xl text-blue-100 mb-10 max-w-lg leading-relaxed">
                            Modern wealth management for affluent Indians. Data-driven decisions,
                            daily monitoring, and personalized strategies.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link
                                href="/contact"
                                className="bg-white text-primary-700 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-50 transition-all duration-300 flex items-center justify-center shadow-2xl hover:shadow-3xl"
                            >
                                Start Your Journey
                            </Link>
                            <Link
                                href="/solutions"
                                className="border-2 border-white/50 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white/10 backdrop-blur-sm transition-all duration-300 flex items-center justify-center"
                            >
                                Explore Solutions
                            </Link>
                        </div>
                    </motion.div>

                    {/* Right Visual */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative"
                    >
                        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 lg:p-12 shadow-2xl border border-white/20">
                            <div className="grid grid-cols-2 gap-6">
                                <div className="bg-white/20 rounded-2xl p-6">
                                    <div className="text-2xl font-bold text-gold-400 mb-2">+18%</div>
                                    <div className="text-sm opacity-90">Annual Returns</div>
                                </div>
                                <div className="bg-white/20 rounded-2xl p-6">
                                    <div className="text-2xl font-bold text-gold-400 mb-2">₹500Cr+</div>
                                    <div className="text-sm opacity-90">AUM</div>
                                </div>
                                <div className="bg-white/20 rounded-2xl p-6 col-span-2">
                                    <div className="text-lg font-semibold mb-2">Daily Monitoring</div>
                                    <div className="text-sm opacity-90">Real-time portfolio optimization</div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
