'use client'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useState, useEffect } from 'react'

const testimonials = [
    {
        quote: "Viable's transparency gave me the confidence I needed to invest aggressively.",
        author: "Sudeep Goenka",
        title: "Director, Goldiee Group",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
    },
    {
        quote: "With Viable, I found the right partner for the next 25 years of my wealth journey.",
        author: "Dr. Sanjay Arora",
        title: "Founder, Suburban Diagnostics",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
    },
    {
        quote: "Investment experts at Viable have a solid thesis that delivers results.",
        author: "Aadil Bandukwala",
        title: "Marketing Director, HackerRank",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face"
    },
    {
        quote: "Viable brought simplicity and clarity to my complex investment portfolio.",
        author: "Pooja Jauhari",
        title: "Founder & CEO, EMoMee",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
    }
]

export default function TestimonialSlider() {
    const [currentIndex, setCurrentIndex] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % testimonials.length)
        }, 5000)
        return () => clearInterval(interval)
    }, [])

    const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)

    return (
        <section className="py-32 bg-gradient-to-b from-gray-50 to-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="text-center mb-20"
                >
                    <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                        Trusted by India's top minds
                    </h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Hear from our clients who trust Viable with their financial future.
                    </p>
                </motion.div>

                <div className="relative">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentIndex}
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -50 }}
                            transition={{ duration: 0.5 }}
                            className="max-w-4xl mx-auto"
                        >
                            <div className="bg-white/60 backdrop-blur-xl rounded-3xl p-12 lg:p-20 shadow-2xl border border-white/50">
                                <div className="text-center">
                                    <div className="w-24 h-24 mx-auto mb-8 rounded-full overflow-hidden ring-4 ring-gold-400/20">
                                        <img
                                            src={testimonials[currentIndex].avatar}
                                            alt={testimonials[currentIndex].author}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>

                                    <blockquote className="text-2xl md:text-3xl lg:text-4xl font-serif italic text-gray-900 mb-8 leading-relaxed">
                                        "{testimonials[currentIndex].quote}"
                                    </blockquote>

                                    <div className="flex flex-col items-center space-y-2">
                                        <div className="font-bold text-xl text-gray-900">
                                            {testimonials[currentIndex].author}
                                        </div>
                                        <div className="text-lg text-primary-600 font-medium">
                                            {testimonials[currentIndex].title}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Navigation Dots */}
                    <div className="flex justify-center space-x-2 mt-12">
                        {testimonials.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentIndex(index)}
                                className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentIndex
                                        ? 'bg-primary-600 scale-125'
                                        : 'bg-gray-300 hover:bg-gray-400'
                                    }`}
                            />
                        ))}
                    </div>

                    {/* Navigation Arrows */}
                    <button
                        onClick={prevSlide}
                        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg border hover:shadow-xl transition-all duration-300"
                    >
                        <ChevronLeft className="w-6 h-6 text-gray-700" />
                    </button>
                    <button
                        onClick={nextSlide}
                        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg border hover:shadow-xl transition-all duration-300"
                    >
                        <ChevronRight className="w-6 h-6 text-gray-700" />
                    </button>
                </div>
            </div>
        </section>
    )
}
