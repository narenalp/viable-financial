import { ShieldCheck, Lock, Award } from 'lucide-react'

const trustIndicators = [
    {
        icon: ShieldCheck,
        title: "SEBI Registered",
        description: "Portfolio Manager (INP00000XXXX)",
        color: "text-emerald-600"
    },
    {
        icon: Lock,
        title: "ISO 27001 Certified",
        description: "Enterprise-grade data security",
        color: "text-blue-600"
    },
    {
        icon: Award,
        title: "AMFI Compliant",
        description: "ARN: 248XXX | APMI: 006XX",
        color: "text-gold-600"
    }
]

export default function TrustIndicators() {
    return (
        <section className="py-24 bg-gradient-to-r from-primary-600/5 to-indigo-600/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-3 gap-8">
                    {trustIndicators.map((indicator, index) => (
                        <div key={index} className="text-center p-8 group hover:scale-105 transition-transform duration-300">
                            <div className={`w-20 h-20 mx-auto mb-6 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center group-hover:bg-white/40 transition-all duration-300 ${indicator.color}`}>
                                <indicator.icon className={`w-10 h-10 ${indicator.color}`} />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-3">{indicator.title}</h3>
                            <p className="text-lg text-gray-600">{indicator.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
