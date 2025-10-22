import React from 'react';
import { Link } from 'react-router-dom';

const PageServices = () => {
    const services = [
        {
            id: 1,
            title: "AI Fashion Consultation",
            description: "Get personalized fashion recommendations powered by artificial intelligence that understands your style preferences.",
            icon: "🤖",
            features: ["AI Style Analysis", "Personalized Outfits", "Trend Forecasting", "Virtual Try-On"],
            price: "Free",
            color: "cyan"
        },
        {
            id: 2,
            title: "Smart Fabric Care",
            description: "Professional cleaning and maintenance services for your tech-enhanced clothing and smart fabrics.",
            icon: "👕",
            features: ["Specialized Cleaning", "Tech Component Care", "Fabric Preservation", "Quick Turnaround"],
            price: "$29",
            color: "purple"
        },
        {
            id: 3,
            title: "Custom Tech Integration",
            description: "Bespoke service to integrate smart technology into your existing wardrobe or create custom pieces.",
            icon: "⚡",
            features: ["Custom LED Integration", "Sensor Implementation", "App Development", "Tech Consultation"],
            price: "$199+",
            color: "pink"
        },
        {
            id: 4,
            title: "Virtual Fitting Room",
            description: "Try our entire collection virtually using augmented reality technology from the comfort of your home.",
            icon: "👗",
            features: ["AR Try-On", "Size Recommendations", "Style Matching", "Real-time Preview"],
            price: "Free",
            color: "green"
        },
        {
            id: 5,
            title: "Tech Wear Repair",
            description: "Expert repair services for damaged smart clothing, LED systems, and electronic components.",
            icon: "🔧",
            features: ["Circuit Repair", "LED Replacement", "Fabric Restoration", "Warranty Service"],
            price: "$49",
            color: "blue"
        },
        {
            id: 6,
            title: "Fashion Tech Subscription",
            description: "Monthly subscription service delivering the latest techwear and smart fashion to your doorstep.",
            icon: "📦",
            features: ["Monthly Drops", "Exclusive Items", "Style Curation", "Member Discounts"],
            price: "$99/month",
            color: "orange"
        }
    ];

    const getColorClasses = (color) => {
        const colors = {
            cyan: {
                gradient: "from-cyan-500 to-blue-500",
                bg: "bg-cyan-500/10",
                border: "border-cyan-500/30",
                text: "text-cyan-400"
            },
            purple: {
                gradient: "from-purple-500 to-pink-500",
                bg: "bg-purple-500/10",
                border: "border-purple-500/30",
                text: "text-purple-400"
            },
            pink: {
                gradient: "from-pink-500 to-rose-500",
                bg: "bg-pink-500/10",
                border: "border-pink-500/30",
                text: "text-pink-400"
            },
            green: {
                gradient: "from-green-500 to-emerald-500",
                bg: "bg-green-500/10",
                border: "border-green-500/30",
                text: "text-green-400"
            },
            blue: {
                gradient: "from-blue-500 to-cyan-500",
                bg: "bg-blue-500/10",
                border: "border-blue-500/30",
                text: "text-blue-400"
            },
            orange: {
                gradient: "from-orange-500 to-amber-500",
                bg: "bg-orange-500/10",
                border: "border-orange-500/30",
                text: "text-orange-400"
            }
        };
        return colors[color] || colors.cyan;
    };

    return (
        <div className="min-h-screen bg-gray-900 pt-20">
            {/* Background Elements */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-purple-900/30 to-cyan-900/20"></div>
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]"></div>
            
            {/* Ambient Lights */}
            <div className="absolute top-0 left-0 w-72 h-72 bg-purple-600 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-pulse"></div>
            <div className="absolute bottom-0 right-0 w-72 h-72 bg-cyan-600 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-pulse delay-1000"></div>

            <div className="relative z-10 container mx-auto px-4 py-12">
                {/* Header */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center space-x-2 bg-white/5 backdrop-blur-xl rounded-2xl px-4 py-3 border border-white/10 mb-6">
                        <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                        <span className="text-sm font-medium text-white">🔧 PREMIUM FASHION TECH SERVICES</span>
                    </div>
                    <h1 className="text-5xl md:text-6xl font-black text-white mb-6">
                        OUR SERVICES
                        <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent block">BEYOND FASHION</span>
                    </h1>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light">
                        Complete ecosystem of services to maintain, enhance, and personalize your techwear experience
                    </p>
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                    {services.map((service) => {
                        const color = getColorClasses(service.color);
                        return (
                            <div key={service.id} className="group relative bg-gray-900 rounded-3xl p-6 border border-white/10 hover:border-cyan-500/30 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl overflow-hidden">
                                
                                {/* Background Glow */}
                                <div className={`absolute inset-0 bg-gradient-to-br ${color.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
                                
                                {/* Animated Border */}
                                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-cyan-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                    <div className="absolute inset-[1.5px] rounded-3xl bg-gray-900"></div>
                                </div>

                                <div className="relative z-10">
                                    {/* Icon and Header */}
                                    <div className="flex items-center space-x-4 mb-4">
                                        <div className={`text-3xl ${color.bg} rounded-2xl p-3 border ${color.border}`}>
                                            {service.icon}
                                        </div>
                                        <div>
                                            <h3 className={`text-xl font-black text-white group-hover:bg-gradient-to-r ${color.gradient} group-hover:bg-clip-text group-hover:text-transparent transition-all duration-500`}>
                                                {service.title}
                                            </h3>
                                            <div className={`text-2xl font-black ${color.text}`}>
                                                {service.price}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Description */}
                                    <p className="text-gray-400 mb-4 text-sm leading-relaxed">
                                        {service.description}
                                    </p>

                                    {/* Features */}
                                    <div className="space-y-2 mb-6">
                                        {service.features.map((feature, index) => (
                                            <div key={index} className="flex items-center space-x-2">
                                                <div className={`w-1.5 h-1.5 rounded-full ${color.bg}`}></div>
                                                <span className="text-sm text-gray-300">{feature}</span>
                                            </div>
                                        ))}
                                    </div>

                                    {/* CTA Button */}
                                    <button className={`group/btn w-full bg-gradient-to-r ${color.gradient} text-white py-3 rounded-2xl font-bold hover:shadow-lg transform hover:scale-105 transition-all duration-300 relative overflow-hidden`}>
                                        <div className="absolute -inset-1 bg-cyan-500 rounded-2xl blur opacity-30 group-hover/btn:opacity-50 transition duration-300"></div>
                                        <span className="relative flex items-center justify-center space-x-2 text-sm">
                                            <span>Get Started</span>
                                            <span className="transform group-hover/btn:translate-x-1 transition-transform">→</span>
                                        </span>
                                    </button>
                                </div>

                                {/* Floating Elements */}
                                <div className="absolute -top-1 -right-1 w-2 h-2 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-ping"></div>
                                <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-purple-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200 animate-ping"></div>
                            </div>
                        );
                    })}
                </div>

                {/* CTA Section */}
                <div className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 backdrop-blur-sm rounded-3xl border border-white/10 p-8 text-center">
                    <h2 className="text-3xl font-black text-white mb-4">
                        READY TO ELEVATE YOUR FASHION TECH EXPERIENCE?
                    </h2>
                    <p className="text-gray-400 text-lg mb-6 max-w-2xl mx-auto">
                        Our expert team is here to help you get the most out of your smart clothing and techwear investments.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <button className="group bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-8 py-4 rounded-2xl font-black text-lg hover:from-cyan-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 relative overflow-hidden">
                            <div className="absolute -inset-1 bg-cyan-500 rounded-2xl blur opacity-30 group-hover:opacity-50 transition duration-300"></div>
                            <span className="relative flex items-center space-x-3">
                                <span>📞 Book Consultation</span>
                            </span>
                        </button>
                        
                        <button className="group border-2 border-cyan-500 text-cyan-400 px-8 py-4 rounded-2xl font-black text-lg hover:bg-cyan-500 hover:text-white transform hover:scale-105 transition-all duration-300">
                            <span className="flex items-center space-x-3">
                                <span>💬 Live Chat Support</span>
                            </span>
                        </button>
                        
                        <button className="group border-2 border-purple-500 text-purple-400 px-8 py-4 rounded-2xl font-black text-lg hover:bg-purple-500 hover:text-white transform hover:scale-105 transition-all duration-300">
                            <span className="flex items-center space-x-3">
                                <span>📧 Email Inquiry</span>
                            </span>
                        </button>
                    </div>
                </div>

                {/* Stats Section */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 text-center">
                    <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                        <div className="text-3xl font-black text-cyan-400">500+</div>
                        <div className="text-gray-400 text-sm">Happy Clients</div>
                    </div>
                    <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                        <div className="text-3xl font-black text-purple-400">24/7</div>
                        <div className="text-gray-400 text-sm">Support Available</div>
                    </div>
                    <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                        <div className="text-3xl font-black text-pink-400">98%</div>
                        <div className="text-gray-400 text-sm">Satisfaction Rate</div>
                    </div>
                    <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                        <div className="text-3xl font-black text-green-400">1hr</div>
                        <div className="text-gray-400 text-sm">Avg Response Time</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PageServices;