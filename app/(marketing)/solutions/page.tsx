'use client'
import { motion } from 'framer-motion'

const solutions = [
    {
        title: "Portfolio Management Services",
        description: "Actively managed strategies tailored to your goals and risk profile.",
        features: ["Targeted strategies", "Multi-asset exposure", "Market-responsive"],
        cta: "Explore PMS"
    },
    {
        title: "Alternative Investment Funds",
        description: "Access to private equity, venture capital, and real assets.",
        features: ["Institutional-grade", "Diversified opportunities", "Expert fund selection"],
        cta: "View AIFs"
    },
    {
        title: "Comprehensive Wealth Planning",
        description: "Holistic financial planning beyond just investments.",
        features: ["Tax optimization", "Estate planning", "Goal-based allocation"],
        cta: "Start Planning"
    }
]

export default function SolutionsPage() {
    return (
        <div className="min-h-screen">
            {/* Hero */}
            <section className="bg-gradient-to-r from-primary-600 to-indigo-700 text-white py-32">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6">
                        Investment solutions
                        <span className="block text-gold-400 text-4xl md:text-6xl">for every goal</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-blue-100 mb-12 max-w-3xl mx-auto">
                        From PMS to alternative investments, discover strategies designed for affluent investors.
                    </p>
                </div>
            </section>

            {/* Solutions Grid */}
            <section className="py-32 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-3 gap-8">
                        {solutions.map((solution, index) => (
                            <motion.div
                                key={solution.title}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                className="bg-white rounded-3xl p-10 hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 border border-gray-100"
                            >
                                <h3 className="font-serif text-3xl font-bold text-gray-900 mb-6">
                                    {solution.title}
                                </h3>
                                <p className="text-xl text-gray-600 mb-8">{solution.description}</p>
                                <ul className="space-y-3 mb-10">
                                    {solution.features.map((feature) => (
                                        <li key={feature} className="flex items-center space-x-3">
                                            <div className="w-6 h-6 bg-primary-100 rounded-lg flex items-center justify-center">
                                                <span className="w-3 h-3 bg-primary-600 rounded-full" />
                                            </div>
                                            <span className="font-medium text-gray-700">{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                                <button className="bg-primary-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-primary-700 transition-all duration-300 w-full">
                                    {solution.cta}
                                </button>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}
