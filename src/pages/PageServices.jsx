import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const PageServices = () => {
    const [selectedService, setSelectedService] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const services = [
        {
            id: 1,
            title: "AI Fashion Consultation",
            description: "Get personalized fashion recommendations powered by artificial intelligence that understands your style preferences.",
            icon: "🤖",
            features: ["AI Style Analysis", "Personalized Outfits", "Trend Forecasting", "Virtual Try-On"],
            price: "Free",
            color: "cyan",
            fullDescription: "Our AI Fashion Consultation service uses advanced machine learning algorithms to analyze your style preferences, body type, and lifestyle. Get personalized outfit recommendations that evolve with your taste and the latest fashion trends.",
            benefits: [
                "Save time with AI-curated outfits",
                "Discover new styles that match your personality",
                "Stay ahead of fashion trends",
                "Virtual try-on before you buy"
            ],
            process: [
                "Style questionnaire completion",
                "AI analysis of preferences",
                "Personalized recommendations",
                "Virtual fitting session"
            ],
            duration: "30-45 minutes",
            availability: "24/7"
        },
        {
            id: 2,
            title: "Smart Fabric Care",
            description: "Professional cleaning and maintenance services for your tech-enhanced clothing and smart fabrics.",
            icon: "👕",
            features: ["Specialized Cleaning", "Tech Component Care", "Fabric Preservation", "Quick Turnaround"],
            price: "$29",
            color: "purple",
            fullDescription: "Professional care for your smart clothing and tech fabrics. Our specialized cleaning process ensures your tech-enhanced garments maintain their functionality while staying fresh and clean.",
            benefits: [
                "Extend lifespan of smart clothing",
                "Maintain tech functionality",
                "Expert handling of delicate fabrics",
                "Quick 24-hour service"
            ],
            process: [
                "Initial assessment",
                "Specialized cleaning process",
                "Tech component check",
                "Quality assurance"
            ],
            duration: "24 hours",
            availability: "Mon-Sun, 8AM-8PM"
        },
        {
            id: 3,
            title: "Custom Tech Integration",
            description: "Bespoke service to integrate smart technology into your existing wardrobe or create custom pieces.",
            icon: "⚡",
            features: ["Custom LED Integration", "Sensor Implementation", "App Development", "Tech Consultation"],
            price: "$199+",
            color: "pink",
            fullDescription: "Transform your existing wardrobe or create entirely new pieces with integrated smart technology. From LED lighting to biometric sensors, we bring your tech fashion ideas to life.",
            benefits: [
                "Unique personalized fashion",
                "Cutting-edge technology integration",
                "Professional design consultation",
                "Ongoing technical support"
            ],
            process: [
                "Initial consultation",
                "Design and planning",
                "Tech integration",
                "Testing and delivery"
            ],
            duration: "2-4 weeks",
            availability: "By appointment"
        },
        {
            id: 4,
            title: "Virtual Fitting Room",
            description: "Try our entire collection virtually using augmented reality technology from the comfort of your home.",
            icon: "👗",
            features: ["AR Try-On", "Size Recommendations", "Style Matching", "Real-time Preview"],
            price: "Free",
            color: "green",
            fullDescription: "Experience the future of shopping with our Virtual Fitting Room. Use your smartphone or computer to try on clothes in augmented reality, get perfect size recommendations, and see how outfits look on you in real-time.",
            benefits: [
                "Try before you buy virtually",
                "Accurate size recommendations",
                "Mix and match outfits digitally",
                "Save time and reduce returns"
            ],
            process: [
                "Body measurements scan",
                "Virtual wardrobe setup",
                "AR try-on session",
                "Style recommendations"
            ],
            duration: "15-30 minutes",
            availability: "24/7"
        },
        {
            id: 5,
            title: "Tech Wear Repair",
            description: "Expert repair services for damaged smart clothing, LED systems, and electronic components.",
            icon: "🔧",
            features: ["Circuit Repair", "LED Replacement", "Fabric Restoration", "Warranty Service"],
            price: "$49",
            color: "blue",
            fullDescription: "Don't let damaged tech wear go to waste. Our expert technicians specialize in repairing smart fabrics, LED systems, sensors, and electronic components in your tech clothing.",
            benefits: [
                "Cost-effective repairs",
                "Expert technical knowledge",
                "Genuine parts replacement",
                "Warranty on all repairs"
            ],
            process: [
                "Diagnostic assessment",
                "Repair quote approval",
                "Professional repair",
                "Quality testing"
            ],
            duration: "3-5 business days",
            availability: "Mon-Fri, 9AM-6PM"
        },
        {
            id: 6,
            title: "Fashion Tech Subscription",
            description: "Monthly subscription service delivering the latest techwear and smart fashion to your doorstep.",
            icon: "📦",
            features: ["Monthly Drops", "Exclusive Items", "Style Curation", "Member Discounts"],
            price: "$99/month",
            color: "orange",
            fullDescription: "Join our exclusive Fashion Tech Subscription and receive curated techwear pieces every month. Discover the latest innovations in smart fashion with our expertly selected collections.",
            benefits: [
                "Exclusive member-only pieces",
                "Latest tech fashion trends",
                "Personalized style curation",
                "Significant member discounts"
            ],
            process: [
                "Style profile setup",
                "Monthly curation",
                "Home delivery",
                "Flexible skip/cancel"
            ],
            duration: "Monthly",
            availability: "Ongoing subscription"
        }
    ];

    const getColorClasses = (color) => {
        const colors = {
            cyan: {
                gradient: "from-cyan-500 to-blue-500",
                bg: "bg-cyan-500/10",
                border: "border-cyan-500/30",
                text: "text-cyan-400",
                button: "from-cyan-500 to-blue-500"
            },
            purple: {
                gradient: "from-purple-500 to-pink-500",
                bg: "bg-purple-500/10",
                border: "border-purple-500/30",
                text: "text-purple-400",
                button: "from-purple-500 to-pink-500"
            },
            pink: {
                gradient: "from-pink-500 to-rose-500",
                bg: "bg-pink-500/10",
                border: "border-pink-500/30",
                text: "text-pink-400",
                button: "from-pink-500 to-rose-500"
            },
            green: {
                gradient: "from-green-500 to-emerald-500",
                bg: "bg-green-500/10",
                border: "border-green-500/30",
                text: "text-green-400",
                button: "from-green-500 to-emerald-500"
            },
            blue: {
                gradient: "from-blue-500 to-cyan-500",
                bg: "bg-blue-500/10",
                border: "border-blue-500/30",
                text: "text-blue-400",
                button: "from-blue-500 to-cyan-500"
            },
            orange: {
                gradient: "from-orange-500 to-amber-500",
                bg: "bg-orange-500/10",
                border: "border-orange-500/30",
                text: "text-orange-400",
                button: "from-orange-500 to-amber-500"
            }
        };
        return colors[color] || colors.cyan;
    };

    const openModal = (service) => {
        setSelectedService(service);
        setIsModalOpen(true);
        document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setSelectedService(null);
        document.body.style.overflow = 'auto';
    };

    const handleBookService = (service) => {
        alert(`Booking ${service.title} - Our team will contact you shortly!`);
        closeModal();
    };

    return (
        <div className="min-h-screen bg-gray-900 pt-20">
            {/* Background Elements */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-purple-900/30 to-cyan-900/20"></div>
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]"></div>
            
            {/* Ambient Lights */}
            <div className="absolute top-0 left-0 w-72 h-72 bg-purple-600 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-pulse"></div>
            <div className="absolute bottom-0 right-0 w-72 h-72 bg-cyan-600 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-pulse delay-1000"></div>

            <div className="relative z-10 container mx-auto px-4 py-8 md:py-12">
                {/* Header */}
                <div className="text-center mb-8 md:mb-16">
                    <div className="inline-flex items-center space-x-2 bg-white/5 backdrop-blur-xl rounded-2xl px-3 md:px-4 py-2 md:py-3 border border-white/10 mb-4 md:mb-6">
                        <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                        <span className="text-xs md:text-sm font-medium text-white">🔧 PREMIUM FASHION TECH SERVICES</span>
                    </div>
                    <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-white mb-4 md:mb-6">
                        OUR SERVICES
                        <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent block">BEYOND FASHION</span>
                    </h1>
                    <p className="text-base md:text-xl text-gray-400 max-w-2xl mx-auto font-light px-4">
                        Complete ecosystem of services to maintain, enhance, and personalize your techwear experience
                    </p>
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8 mb-8 md:mb-16">
                    {services.map((service) => {
                        const color = getColorClasses(service.color);
                        return (
                            <div key={service.id} className="group relative bg-gray-900 rounded-2xl md:rounded-3xl p-4 md:p-6 border border-white/10 hover:border-cyan-500/30 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl overflow-hidden cursor-pointer" onClick={() => openModal(service)}>
                                
                                {/* Background Glow */}
                                <div className={`absolute inset-0 bg-gradient-to-br ${color.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
                                
                                {/* Animated Border */}
                                <div className="absolute inset-0 rounded-2xl md:rounded-3xl bg-gradient-to-r from-cyan-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                    <div className="absolute inset-[1.5px] rounded-2xl md:rounded-3xl bg-gray-900"></div>
                                </div>

                                <div className="relative z-10">
                                    {/* Icon and Header */}
                                    <div className="flex items-center space-x-3 md:space-x-4 mb-3 md:mb-4">
                                        <div className={`text-2xl md:text-3xl ${color.bg} rounded-xl md:rounded-2xl p-2 md:p-3 border ${color.border}`}>
                                            {service.icon}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h3 className={`text-lg md:text-xl font-black text-white group-hover:bg-gradient-to-r ${color.gradient} group-hover:bg-clip-text group-hover:text-transparent transition-all duration-500 truncate`}>
                                                {service.title}
                                            </h3>
                                            <div className={`text-xl md:text-2xl font-black ${color.text}`}>
                                                {service.price}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Description */}
                                    <p className="text-gray-400 mb-3 md:mb-4 text-sm leading-relaxed line-clamp-2">
                                        {service.description}
                                    </p>

                                    {/* Features */}
                                    <div className="space-y-1 md:space-y-2 mb-4 md:mb-6">
                                        {service.features.slice(0, 3).map((feature, index) => (
                                            <div key={index} className="flex items-center space-x-2">
                                                <div className={`w-1.5 h-1.5 rounded-full ${color.bg}`}></div>
                                                <span className="text-xs md:text-sm text-gray-300 truncate">{feature}</span>
                                            </div>
                                        ))}
                                        {service.features.length > 3 && (
                                            <div className="flex items-center space-x-2">
                                                <div className={`w-1.5 h-1.5 rounded-full ${color.bg}`}></div>
                                                <span className="text-xs md:text-sm text-gray-400">+{service.features.length - 3} more</span>
                                            </div>
                                        )}
                                    </div>

                                    {/* CTA Button */}
                                    <button className={`group/btn w-full bg-gradient-to-r ${color.button} text-white py-2 md:py-3 rounded-xl md:rounded-2xl font-bold hover:shadow-lg transform hover:scale-105 transition-all duration-300 relative overflow-hidden`}>
                                        <div className="absolute -inset-1 bg-cyan-500 rounded-xl md:rounded-2xl blur opacity-30 group-hover/btn:opacity-50 transition duration-300"></div>
                                        <span className="relative flex items-center justify-center space-x-2 text-xs md:text-sm">
                                            <span>View Details</span>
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
                <div className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 backdrop-blur-sm rounded-2xl md:rounded-3xl border border-white/10 p-6 md:p-8 text-center mb-8 md:mb-16">
                    <h2 className="text-xl md:text-3xl font-black text-white mb-3 md:mb-4">
                        READY TO ELEVATE YOUR FASHION TECH EXPERIENCE?
                    </h2>
                    <p className="text-gray-400 text-sm md:text-lg mb-4 md:mb-6 max-w-2xl mx-auto">
                        Our expert team is here to help you get the most out of your smart clothing and techwear investments.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center items-center">
                        <button className="group bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-6 md:px-8 py-3 md:py-4 rounded-2xl font-black text-sm md:text-lg hover:from-cyan-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 relative overflow-hidden w-full sm:w-auto">
                            <div className="absolute -inset-1 bg-cyan-500 rounded-2xl blur opacity-30 group-hover:opacity-50 transition duration-300"></div>
                            <span className="relative flex items-center justify-center space-x-2 md:space-x-3">
                                <span>📞 Book Consultation</span>
                            </span>
                        </button>
                        
                        <button className="group border-2 border-cyan-500 text-cyan-400 px-6 md:px-8 py-3 md:py-4 rounded-2xl font-black text-sm md:text-lg hover:bg-cyan-500 hover:text-white transform hover:scale-105 transition-all duration-300 w-full sm:w-auto">
                            <span className="flex items-center justify-center space-x-2 md:space-x-3">
                                <span>💬 Live Chat Support</span>
                            </span>
                        </button>
                        
                        <button className="group border-2 border-purple-500 text-purple-400 px-6 md:px-8 py-3 md:py-4 rounded-2xl font-black text-sm md:text-lg hover:bg-purple-500 hover:text-white transform hover:scale-105 transition-all duration-300 w-full sm:w-auto">
                            <span className="flex items-center justify-center space-x-2 md:space-x-3">
                                <span>📧 Email Inquiry</span>
                            </span>
                        </button>
                    </div>
                </div>

                {/* Stats Section */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mt-8 md:mt-16 text-center">
                    <div className="bg-white/5 backdrop-blur-sm rounded-xl md:rounded-2xl p-4 md:p-6 border border-white/10">
                        <div className="text-xl md:text-3xl font-black text-cyan-400">500+</div>
                        <div className="text-gray-400 text-xs md:text-sm">Happy Clients</div>
                    </div>
                    <div className="bg-white/5 backdrop-blur-sm rounded-xl md:rounded-2xl p-4 md:p-6 border border-white/10">
                        <div className="text-xl md:text-3xl font-black text-purple-400">24/7</div>
                        <div className="text-gray-400 text-xs md:text-sm">Support Available</div>
                    </div>
                    <div className="bg-white/5 backdrop-blur-sm rounded-xl md:rounded-2xl p-4 md:p-6 border border-white/10">
                        <div className="text-xl md:text-3xl font-black text-pink-400">98%</div>
                        <div className="text-gray-400 text-xs md:text-sm">Satisfaction Rate</div>
                    </div>
                    <div className="bg-white/5 backdrop-blur-sm rounded-xl md:rounded-2xl p-4 md:p-6 border border-white/10">
                        <div className="text-xl md:text-3xl font-black text-green-400">1hr</div>
                        <div className="text-gray-400 text-xs md:text-sm">Avg Response Time</div>
                    </div>
                </div>

                {/* Back to Home */}
                <div className="text-center mt-8 md:mt-12 pt-6 md:pt-8 border-t border-white/10">
                    <Link 
                        to="/"
                        className="inline-flex items-center space-x-2 md:space-x-3 bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-6 md:px-8 py-3 md:py-4 rounded-2xl font-bold hover:from-cyan-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 text-sm md:text-base"
                    >
                        <span>🏠</span>
                        <span>Back to Home Page</span>
                    </Link>
                </div>
            </div>

            {/* Service Detail Modal */}
            {isModalOpen && selectedService && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
                    <div className="relative bg-gray-900 rounded-2xl md:rounded-3xl border border-white/20 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                        {/* Close Button */}
                        <button
                            onClick={closeModal}
                            className="absolute top-4 right-4 z-20 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full p-2 transition-all duration-300"
                        >
                            <span className="text-white text-lg">✕</span>
                        </button>

                        <div className="p-6 md:p-8">
                            {(() => {
                                const color = getColorClasses(selectedService.color);
                                return (
                                    <>
                                        {/* Header */}
                                        <div className="flex items-start space-x-4 mb-6">
                                            <div className={`text-3xl md:text-4xl ${color.bg} rounded-2xl p-3 border ${color.border}`}>
                                                {selectedService.icon}
                                            </div>
                                            <div className="flex-1">
                                                <h2 className={`text-2xl md:text-3xl font-black text-white mb-2`}>
                                                    {selectedService.title}
                                                </h2>
                                                <div className={`text-2xl md:text-3xl font-black ${color.text} mb-2`}>
                                                    {selectedService.price}
                                                </div>
                                                <p className="text-gray-400 text-sm md:text-base">
                                                    {selectedService.description}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Full Description */}
                                        <div className="mb-6">
                                            <h3 className="text-white font-bold text-lg mb-3">Service Overview</h3>
                                            <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                                                {selectedService.fullDescription}
                                            </p>
                                        </div>

                                        {/* Benefits */}
                                        <div className="mb-6">
                                            <h3 className="text-white font-bold text-lg mb-3">Key Benefits</h3>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                                {selectedService.benefits.map((benefit, index) => (
                                                    <div key={index} className="flex items-center space-x-2">
                                                        <div className={`w-2 h-2 rounded-full ${color.bg}`}></div>
                                                        <span className="text-gray-300 text-sm">{benefit}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Process */}
                                        <div className="mb-6">
                                            <h3 className="text-white font-bold text-lg mb-3">How It Works</h3>
                                            <div className="space-y-2">
                                                {selectedService.process.map((step, index) => (
                                                    <div key={index} className="flex items-center space-x-3">
                                                        <div className={`flex-shrink-0 w-6 h-6 rounded-full ${color.bg} border ${color.border} flex items-center justify-center`}>
                                                            <span className={`text-xs font-bold ${color.text}`}>{index + 1}</span>
                                                        </div>
                                                        <span className="text-gray-300 text-sm">{step}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Service Details */}
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                                            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                                                <h4 className="text-white font-bold mb-2">Duration</h4>
                                                <p className={`text-sm ${color.text}`}>{selectedService.duration}</p>
                                            </div>
                                            <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                                                <h4 className="text-white font-bold mb-2">Availability</h4>
                                                <p className={`text-sm ${color.text}`}>{selectedService.availability}</p>
                                            </div>
                                        </div>

                                        {/* Features */}
                                        <div className="mb-6">
                                            <h3 className="text-white font-bold text-lg mb-3">Features Included</h3>
                                            <div className="flex flex-wrap gap-2">
                                                {selectedService.features.map((feature, index) => (
                                                    <span key={index} className={`${color.bg} ${color.text} px-3 py-1 rounded-full text-xs md:text-sm border ${color.border}`}>
                                                        {feature}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Action Buttons */}
                                        <div className="flex flex-col sm:flex-row gap-3">
                                            <button
                                                onClick={() => handleBookService(selectedService)}
                                                className={`flex-1 bg-gradient-to-r ${color.button} text-white py-3 md:py-4 rounded-2xl font-bold hover:shadow-lg transform hover:scale-105 transition-all duration-300 relative overflow-hidden`}
                                            >
                                                <div className="absolute -inset-1 bg-cyan-500 rounded-2xl blur opacity-30 group-hover:opacity-50 transition duration-300"></div>
                                                <span className="relative flex items-center justify-center space-x-2 text-sm md:text-base">
                                                    <span>Book This Service</span>
                                                </span>
                                            </button>
                                            <button
                                                onClick={closeModal}
                                                className="flex-1 border-2 border-white/20 text-white py-3 md:py-4 rounded-2xl font-bold hover:border-white/40 transform hover:scale-105 transition-all duration-300"
                                            >
                                                Learn More
                                            </button>
                                        </div>
                                    </>
                                );
                            })()}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PageServices;