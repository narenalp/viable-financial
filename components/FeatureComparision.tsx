'use client'
import { motion } from 'framer-motion'

const features = [
    {
        title: "Daily portfolio tracking",
        description: "Market impact monitored 24/7",
        traditional: "RM busy acquiring new clients"
    },
    {
        title: "Instant portfolio rebalancing",
        description: "AI-driven optimization in real-time",
        traditional: "Manual processes cause delays"
    },
    {
        title: "Automated opportunity capture",
        description: "Capitalizes on market movements instantly",
        traditional: "Requires client approval for every move"
    },
    {
        title: "Transparent reporting",
        description: "Clear, real-time impact updates",
        traditional: "Outdated quarterly PDF reports"
    }
]

export default function FeatureComparison() {
    return (
        <section className="py-32 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="text-center mb-20"
                >
                    <h2 className="font-serif text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                        How Viable does things differently
                    </h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Modern technology meets expert financial guidance.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="group bg-white rounded-3xl p-10 border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
                        >
                            <div className="flex items-start space-x-4 mb-6">
                                <div className="w-12 h-12 bg-gradient-to-r from-primary-600 to-gold-500 rounded-2xl flex items-center justify-center flex-shrink-0 mt-1">
                                    <span className="text-white font-bold text-lg">{index + 1}</span>
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                                    <p className="text-gray-600">{feature.description}</p>
                                </div>
                            </div>

                            <div className="bg-gradient-to-r from-gray-50 to-gray-100 p-6 rounded-2xl border-l-4 border-primary-500">
                                <p className="text-sm font-medium text-gray-700 italic">
                                    <span className="text-primary-600 font-bold">VS Traditional:</span> {feature.traditional}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
