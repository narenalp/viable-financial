import Link from 'next/link'
import { Phone, Mail, MapPin } from 'lucide-react'

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid md:grid-cols-4 gap-8 mb-12">
                    {/* Brand */}
                    <div className="md:col-span-1">
                        <div className="flex items-center space-x-3 mb-6">
                            <div className="w-12 h-12 bg-gradient-to-r from-primary-600 to-gold-500 rounded-xl flex items-center justify-center">
                                <span className="text-white font-bold text-lg">V</span>
                            </div>
                            <span className="font-serif text-2xl font-bold">Viable</span>
                        </div>
                        <p className="text-gray-400 mb-6 max-w-sm">
                            Modern wealth management for affluent Indians. Data-driven decisions, daily monitoring.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center hover:bg-white/40 transition-colors">
                                <Phone className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center hover:bg-white/40 transition-colors">
                                <Mail className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-xl font-bold mb-6">Solutions</h4>
                        <ul className="space-y-3 text-gray-400">
                            <li><Link href="/solutions/pms" className="hover:text-white transition-colors">Portfolio Management</Link></li>
                            <li><Link href="/solutions/aif" className="hover:text-white transition-colors">Alternative Investments</Link></li>
                            <li><Link href="/solutions/wealth" className="hover:text-white transition-colors">Wealth Planning</Link></li>
                        </ul>
                    </div>

                    {/* Insights */}
                    <div>
                        <h4 className="text-xl font-bold mb-6">Insights</h4>
                        <ul className="space-y-3 text-gray-400">
                            <li><Link href="/insights/market" className="hover:text-white transition-colors">Market Updates</Link></li>
                            <li><Link href="/insights/strategy" className="hover:text-white transition-colors">Investment Strategy</Link></li>
                            <li><Link href="/newsletter" className="hover:text-white transition-colors">Weekly Newsletter</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-xl font-bold mb-6">Anand, Gujarat</h4>
                        <div className="space-y-4 text-gray-400">
                            <div className="flex items-center space-x-3">
                                <MapPin className="w-5 h-5 text-primary-400" />
                                <span>Plot 123, V V Nagar, Anand</span>
                            </div>
                            <div className="flex items-start space-x-3">
                                <Phone className="w-5 h-5 text-primary-400 mt-0.5" />
                                <span>+91 2692-XXXXXX</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
                    <p>&copy; 2026 Viable Financial Services Inc. All rights reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
                        <Link href="/disclosure" className="hover:text-white transition-colors">Regulatory Disclosure</Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}
