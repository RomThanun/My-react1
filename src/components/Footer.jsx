import React, { useState } from 'react';

const Footer = () => {
    const [email, setEmail] = useState('');
    const [isSubscribed, setIsSubscribed] = useState(false);
    const [activeLink, setActiveLink] = useState(null);

    const handleSubscribe = (e) => {
        e.preventDefault();
        if (email) {
            setIsSubscribed(true);
            setEmail('');
            setTimeout(() => setIsSubscribed(false), 3000);
        }
    };

    const quickLinks = [
        { name: 'AI Fashion', icon: '🤖', href: '/ai-fashion' },
        { name: 'Digital Traditional', icon: '🎎', href: '/traditional' },
        { name: 'Smart Wear', icon: '👕', href: '/smart-wear' },
        { name: 'AR Try-On', icon: '👓', href: '/ar-tryon' },
        { name: 'NFT Collection', icon: '🖼️', href: '/nft' },
        { name: 'Custom Design', icon: '🎨', href: '/custom' }
    ];

    const supportLinks = [
        { name: 'Help Center', icon: '❓', href: '/help' },
        { name: 'Shipping Info', icon: '🚚', href: '/shipping' },
        { name: 'Returns', icon: '🔄', href: '/returns' },
        { name: 'Size Guide', icon: '📏', href: '/size-guide' },
        { name: 'Contact Us', icon: '📞', href: '/contact' },
        { name: 'Privacy Policy', icon: '🔒', href: '/privacy' }
    ];

    const socialLinks = [
        { icon: '📘', name: 'Facebook', href: '#' },
        { icon: '📷', name: 'Instagram', href: '#' },
        { icon: '🐦', name: 'Twitter', href: '#' },
        { icon: '💼', name: 'LinkedIn', href: '#' },
        { icon: '🎵', name: 'TikTok', href: '#' },
        { icon: '📺', name: 'YouTube', href: '#' }
    ];

    const features = [
        { icon: '🚀', title: 'Fast Shipping', desc: '2-3 days delivery', color: 'cyan' },
        { icon: '💎', title: 'Premium Quality', desc: 'AI-optimized fabrics', color: 'purple' },
        { icon: '🔄', title: 'Easy Returns', desc: '30 days guarantee', color: 'pink' },
        { icon: '🔒', title: 'Secure Payment', desc: '256-bit encryption', color: 'green' }
    ];

    const paymentMethods = [
        { name: 'Visa', icon: '💳' },
        { name: 'Mastercard', icon: '🔵' },
        { name: 'Apple Pay', icon: '📱' },
        { name: 'PayPal', icon: '🅿️' },
        { name: 'Google Pay', icon: '⚡' },
        { name: 'Cryptocurrency', icon: '₿' }
    ];

    const getColorClasses = (color) => {
        const colors = {
            cyan: 'from-cyan-500 to-blue-500',
            purple: 'from-purple-500 to-pink-500',
            pink: 'from-pink-500 to-rose-500',
            green: 'from-green-500 to-emerald-500'
        };
        return colors[color] || colors.cyan;
    };

    return (
        <footer className="relative bg-gray-900 overflow-hidden">
            {/* Same Animated Background as Navbar */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-purple-900/30 to-cyan-900/20"></div>
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]"></div>
            
            {/* Ambient Lights */}
            <div className="absolute top-0 left-0 w-72 h-72 bg-purple-600 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-pulse"></div>
            <div className="absolute bottom-0 right-0 w-72 h-72 bg-cyan-600 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-pulse delay-1000"></div>

            {/* Main Footer Content */}
            <div className="relative z-10 container mx-auto px-4 py-12 md:py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-8 md:mb-12">
                    {/* Brand Column */}
                    <div className="lg:col-span-1">
                        <div className="flex items-center space-x-3 mb-4 md:mb-6">
                            <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-xl md:rounded-2xl flex items-center justify-center">
                                <span className="text-white font-bold text-base md:text-lg">K</span>
                            </div>
                            <div>
                                <h3 className="text-xl md:text-2xl font-black text-white">KHMER.TECH</h3>
                                <p className="text-cyan-400 text-xs md:text-sm">Future Fashion</p>
                            </div>
                        </div>
                        <p className="text-gray-400 mb-4 md:mb-6 leading-relaxed text-sm md:text-base">
                            Where tradition meets technology. Creating the future of fashion with AI-powered designs and smart fabrics.
                        </p>
                        <div className="flex flex-wrap gap-2 md:gap-4">
                            {socialLinks.map((social, index) => (
                                <a
                                    key={index}
                                    href={social.href}
                                    className="group relative w-8 h-8 md:w-10 md:h-10 bg-white/5 backdrop-blur-sm rounded-lg md:rounded-xl border border-white/10 hover:border-cyan-500/30 hover:bg-cyan-500/10 transition-all duration-300 transform hover:scale-110 flex items-center justify-center"
                                    onMouseEnter={() => setActiveLink(social.name)}
                                    onMouseLeave={() => setActiveLink(null)}
                                >
                                    <span className="text-base md:text-lg">{social.icon}</span>
                                    {/* Tooltip */}
                                    <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                                        {social.name}
                                    </div>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="lg:col-span-1">
                        <h4 className="text-base md:text-lg font-black text-white mb-4 md:mb-6 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                            EXPLORE
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-3">
                            {quickLinks.map((link, index) => (
                                <a 
                                    key={index} 
                                    href={link.href}
                                    className="flex items-center space-x-2 text-gray-400 hover:text-cyan-400 transition-all duration-300 transform hover:translate-x-2 group p-2 rounded-lg hover:bg-white/5"
                                    onMouseEnter={() => setActiveLink(link.name)}
                                    onMouseLeave={() => setActiveLink(null)}
                                >
                                    <span className="text-sm">{link.icon}</span>
                                    <span className="text-sm md:text-base">{link.name}</span>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Support */}
                    <div className="lg:col-span-1">
                        <h4 className="text-base md:text-lg font-black text-white mb-4 md:mb-6 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                            SUPPORT
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-3">
                            {supportLinks.map((link, index) => (
                                <a 
                                    key={index} 
                                    href={link.href}
                                    className="flex items-center space-x-2 text-gray-400 hover:text-purple-400 transition-all duration-300 transform hover:translate-x-2 group p-2 rounded-lg hover:bg-white/5"
                                    onMouseEnter={() => setActiveLink(link.name)}
                                    onMouseLeave={() => setActiveLink(null)}
                                >
                                    <span className="text-sm">{link.icon}</span>
                                    <span className="text-sm md:text-base">{link.name}</span>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Newsletter */}
                    <div className="lg:col-span-1">
                        <h4 className="text-base md:text-lg font-black text-white mb-4 md:mb-6 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                            STAY UPDATED
                        </h4>
                        <p className="text-gray-400 mb-3 md:mb-4 text-xs md:text-sm">
                            Get the latest on new collections, AI fashion tech, and exclusive offers.
                        </p>
                        <div className="space-y-3 md:space-y-4">
                            <form onSubmit={handleSubscribe} className="relative">
                                <input 
                                    type="email" 
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl md:rounded-2xl px-3 md:px-4 py-2 md:py-3 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-500/30 transition-all duration-300 text-sm md:text-base"
                                    required
                                />
                                <button 
                                    type="submit"
                                    className="absolute right-1 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-3 py-1 md:px-4 md:py-2 rounded-lg md:rounded-xl text-xs md:text-sm font-bold hover:from-cyan-600 hover:to-purple-700 transition-all duration-300"
                                >
                                    {isSubscribed ? '✅' : 'Subscribe'}
                                </button>
                            </form>
                            
                            {isSubscribed && (
                                <div className="bg-green-500/20 border border-green-500/30 rounded-xl p-3 text-green-400 text-sm">
                                    🎉 Thank you for subscribing! Welcome to the future of fashion.
                                </div>
                            )}
                            
                            <div className="flex items-center space-x-2 text-xs md:text-sm text-gray-400">
                                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                                <span>Join 50K+ fashion innovators</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 py-6 md:py-8 border-t border-b border-white/10 mb-6 md:mb-8">
                    {features.map((feature, index) => (
                        <div key={index} className="text-center group p-3 md:p-4 rounded-xl hover:bg-white/5 transition-all duration-300">
                            <div className={`w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br ${getColorClasses(feature.color)}/10 rounded-xl md:rounded-2xl border ${getColorClasses(feature.color).split(' ')[0]}/20 flex items-center justify-center mx-auto mb-2 md:mb-3 group-hover:scale-110 transition-all duration-300`}>
                                <span className="text-xl md:text-2xl">{feature.icon}</span>
                            </div>
                            <h5 className="text-white font-bold mb-1 text-sm md:text-base">{feature.title}</h5>
                            <p className="text-gray-400 text-xs md:text-sm">{feature.desc}</p>
                        </div>
                    ))}
                </div>

                {/* Contact Info */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8 text-center md:text-left">
                    <div className="flex flex-col items-center md:items-start space-y-2">
                        <div className="flex items-center space-x-2 text-cyan-400">
                            <span>📧</span>
                            <span className="text-sm md:text-base">hello@khmer.tech</span>
                        </div>
                        <div className="text-gray-400 text-xs md:text-sm">Email Support</div>
                    </div>
                    <div className="flex flex-col items-center md:items-start space-y-2">
                        <div className="flex items-center space-x-2 text-purple-400">
                            <span>📞</span>
                            <span className="text-sm md:text-base">+855 123 456 789</span>
                        </div>
                        <div className="text-gray-400 text-xs md:text-sm">Phone Support</div>
                    </div>
                    <div className="flex flex-col items-center md:items-start space-y-2">
                        <div className="flex items-center space-x-2 text-green-400">
                            <span>🕒</span>
                            <span className="text-sm md:text-base">24/7 Available</span>
                        </div>
                        <div className="text-gray-400 text-xs md:text-sm">Live Chat</div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="flex flex-col md:flex-row items-center justify-between pt-6 md:pt-8 border-t border-white/10 space-y-4 md:space-y-0">
                    <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-4 text-gray-400 text-xs md:text-sm text-center sm:text-left">
                        <span>© 2024 Khmer.Tech. All rights reserved.</span>
                        <span className="hidden sm:block">•</span>
                        <span>Made with ❤️ for the future of fashion</span>
                    </div>
                    <div className="flex flex-wrap justify-center gap-2">
                        {paymentMethods.map((payment, index) => (
                            <span 
                                key={index} 
                                className="text-gray-400 text-xs bg-white/5 px-2 py-1 rounded-full border border-white/10 flex items-center space-x-1"
                            >
                                <span>{payment.icon}</span>
                                <span className="hidden xs:inline">{payment.name}</span>
                            </span>
                        ))}
                    </div>
                </div>

                {/* Back to Top Button */}
                <div className="flex justify-center mt-6 md:mt-8">
                    <button
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        className="group bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-6 py-3 rounded-2xl font-bold hover:from-cyan-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 flex items-center space-x-2 text-sm md:text-base"
                    >
                        <span>⬆️</span>
                        <span>Back to Top</span>
                    </button>
                </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute bottom-4 left-4 w-3 h-3 bg-cyan-400 rounded-full opacity-20 animate-ping"></div>
            <div className="absolute top-4 right-4 w-2 h-2 bg-purple-400 rounded-full opacity-20 animate-ping animation-delay-1000"></div>
            <div className="absolute top-1/2 left-1/4 w-1 h-1 bg-pink-400 rounded-full opacity-20 animate-ping animation-delay-500"></div>
        </footer>
    );
};

export default Footer;