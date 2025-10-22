const Footer = () => {
    return (
        <footer className="relative bg-gray-900 overflow-hidden">
            {/* Same Animated Background as Navbar */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-purple-900/30 to-cyan-900/20"></div>
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]"></div>
            
            {/* Ambient Lights */}
            <div className="absolute top-0 left-0 w-72 h-72 bg-purple-600 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-pulse"></div>
            <div className="absolute bottom-0 right-0 w-72 h-72 bg-cyan-600 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-pulse delay-1000"></div>

            {/* Main Footer Content */}
            <div className="relative z-10 container mx-auto px-4 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mb-12">
                    {/* Brand Column */}
                    <div className="lg:col-span-1">
                        <div className="flex items-center space-x-3 mb-6">
                            <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-2xl flex items-center justify-center">
                                <span className="text-white font-bold text-lg">K</span>
                            </div>
                            <div>
                                <h3 className="text-2xl font-black text-white">KHMER.TECH</h3>
                                <p className="text-cyan-400 text-sm">Future Fashion</p>
                            </div>
                        </div>
                        <p className="text-gray-400 mb-6 leading-relaxed">
                            Where tradition meets technology. Creating the future of fashion with AI-powered designs and smart fabrics.
                        </p>
                        <div className="flex space-x-4">
                            {['📘', '📷', '🐦', '💼'].map((icon, index) => (
                                <button key={index} className="w-10 h-10 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 hover:border-cyan-500/30 hover:bg-cyan-500/10 transition-all duration-300 transform hover:scale-110 flex items-center justify-center">
                                    <span className="text-lg">{icon}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="lg:col-span-1">
                        <h4 className="text-lg font-black text-white mb-6 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                            EXPLORE
                        </h4>
                        <div className="space-y-3">
                            {['AI Fashion', 'Digital Traditional', 'Smart Wear', 'AR Try-On', 'NFT Collection', 'Custom Design'].map((link, index) => (
                                <a key={index} href="#" className="block text-gray-400 hover:text-cyan-400 transition-all duration-300 transform hover:translate-x-2 group">
                                    <span className="flex items-center space-x-2">
                                        <span className="w-1 h-1 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                                        <span>{link}</span>
                                    </span>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Support */}
                    <div className="lg:col-span-1">
                        <h4 className="text-lg font-black text-white mb-6 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                            SUPPORT
                        </h4>
                        <div className="space-y-3">
                            {['Help Center', 'Shipping Info', 'Returns', 'Size Guide', 'Contact Us', 'Privacy Policy'].map((link, index) => (
                                <a key={index} href="#" className="block text-gray-400 hover:text-purple-400 transition-all duration-300 transform hover:translate-x-2 group">
                                    <span className="flex items-center space-x-2">
                                        <span className="w-1 h-1 bg-purple-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                                        <span>{link}</span>
                                    </span>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Newsletter */}
                    <div className="lg:col-span-1">
                        <h4 className="text-lg font-black text-white mb-6 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                            STAY UPDATED
                        </h4>
                        <p className="text-gray-400 mb-4 text-sm">
                            Get the latest on new collections, AI fashion tech, and exclusive offers.
                        </p>
                        <div className="space-y-4">
                            <div className="relative">
                                <input 
                                    type="email" 
                                    placeholder="Enter your email"
                                    className="w-full bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-500/30 transition-all duration-300"
                                />
                                <button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-4 py-2 rounded-xl text-sm font-bold hover:from-cyan-600 hover:to-purple-700 transition-all duration-300">
                                    Subscribe
                                </button>
                            </div>
                            <div className="flex items-center space-x-2 text-sm text-gray-400">
                                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                                <span>Join 50K+ fashion innovators</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-8 border-t border-b border-white/10 mb-8">
                    {[
                        { icon: '🚀', title: 'Fast Shipping', desc: '2-3 days delivery' },
                        { icon: '💎', title: 'Premium Quality', desc: 'AI-optimized fabrics' },
                        { icon: '🔄', title: 'Easy Returns', desc: '30 days guarantee' },
                        { icon: '🔒', title: 'Secure Payment', desc: '256-bit encryption' }
                    ].map((feature, index) => (
                        <div key={index} className="text-center group">
                            <div className="w-12 h-12 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 rounded-2xl border border-cyan-500/20 flex items-center justify-center mx-auto mb-3 group-hover:from-cyan-500/20 group-hover:to-purple-500/20 transition-all duration-300">
                                <span className="text-2xl">{feature.icon}</span>
                            </div>
                            <h5 className="text-white font-bold mb-1">{feature.title}</h5>
                            <p className="text-gray-400 text-sm">{feature.desc}</p>
                        </div>
                    ))}
                </div>

                {/* Bottom Bar */}
                <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/10">
                    <div className="flex items-center space-x-4 text-gray-400 text-sm mb-4 md:mb-0">
                        <span>© 2024 Khmer.Tech. All rights reserved.</span>
                        <span className="hidden md:block">•</span>
                        <span>Made with ❤️ for the future of fashion</span>
                    </div>
                    <div className="flex items-center space-x-6">
                        {['💳 Visa', '🔵 Mastercard', '📱 Apple Pay', '🅿️ PayPal'].map((payment, index) => (
                            <span key={index} className="text-gray-400 text-sm bg-white/5 px-3 py-1 rounded-full border border-white/10">
                                {payment}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute bottom-10 left-10 w-4 h-4 bg-cyan-400 rounded-full opacity-20 animate-ping"></div>
            <div className="absolute top-10 right-10 w-3 h-3 bg-purple-400 rounded-full opacity-20 animate-ping animation-delay-1000"></div>
        </footer>
    )
}

export default Footer;