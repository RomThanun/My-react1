const Hero = () => {
    return (
        <section className="relative min-h-screen bg-gray-900 overflow-hidden">
            {/* Animated Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-purple-900/30 to-cyan-900/20"></div>
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]"></div>
            
            {/* Ambient Lights */}
            <div className="absolute top-1/4 -left-10 w-72 h-72 bg-purple-600 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-pulse"></div>
            <div className="absolute bottom-1/4 -right-10 w-72 h-72 bg-cyan-600 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-pulse delay-1000"></div>

            <div className="relative z-10 container mx-auto px-4 py-20 flex items-center min-h-screen">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
                    {/* Text Content */}
                    <div className="text-white space-y-8">
                        {/* Badge */}
                        <div className="inline-flex items-center space-x-2 bg-white/5 backdrop-blur-xl rounded-2xl px-4 py-3 border border-white/10 hover:border-cyan-500/30 transition-all duration-300 group">
                            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-ping"></div>
                            <span className="text-sm font-medium">🚀 AI-Powered Fashion 2024</span>
                            <div className="bg-cyan-500 text-gray-900 text-xs px-2 py-1 rounded-full font-bold">
                                BETA
                            </div>
                        </div>

                        {/* Main Heading */}
                        <h1 className="text-5xl md:text-7xl font-black leading-tight">
                            WHERE TRADITION
                            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent block"> MEETS TECH</span>
                        </h1>

                        {/* Description */}
                        <p className="text-xl text-gray-300 max-w-2xl font-light leading-relaxed">
                            Experience the future of Khmer fashion with AI-designed patterns, smart fabrics, and digital traditional wear that honors heritage while embracing innovation.
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4">
                            <button className="group bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-8 py-4 rounded-2xl font-bold hover:from-cyan-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-3 relative overflow-hidden">
                                <div className="absolute -inset-1 bg-cyan-500 rounded-2xl blur opacity-30 group-hover:opacity-50 transition duration-300"></div>
                                <span>🎮 Explore Digital Collection</span>
                                <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </button>
                            
                            <button className="group border-2 border-white/20 text-white px-8 py-4 rounded-2xl font-bold hover:border-cyan-500/50 hover:bg-cyan-500/10 transform hover:scale-105 transition-all duration-300 backdrop-blur-sm">
                                <span className="flex items-center space-x-3">
                                    <span>👁️ AR Try-On</span>
                                    <span className="bg-cyan-500 text-gray-900 text-xs px-2 py-1 rounded-full font-bold">NEW</span>
                                </span>
                            </button>
                        </div>

                        {/* Tech Stats */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-white/10">
                            {[
                                { number: '5K+', label: 'Digital Designs', emoji: '🎨', color: 'text-cyan-400' },
                                { number: '2.3K', label: 'AR Try-Ons', emoji: '👁️', color: 'text-purple-400' },
                                { number: '98%', label: 'AI Accuracy', emoji: '🤖', color: 'text-green-400' },
                                { number: '24/7', label: 'Tech Support', emoji: '⚡', color: 'text-yellow-400' }
                            ].map((stat, index) => (
                                <div key={index} className="text-center group">
                                    <div className={`text-2xl font-black ${stat.color} group-hover:scale-110 transition-transform duration-300`}>
                                        {stat.number}
                                    </div>
                                    <div className="text-gray-400 text-sm font-medium mt-1">{stat.emoji} {stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Visual Content */}
                    <div className="relative">
                        {/* Main Card */}
                        <div className="relative z-10 bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/10 shadow-2xl transform hover:scale-105 transition-all duration-500">
                            <div className="aspect-square bg-gradient-to-br from-cyan-500/20 to-purple-600/20 rounded-2xl border border-cyan-500/30 flex items-center justify-center relative overflow-hidden">
                                {/* Animated Grid Inside */}
                                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:32px_32px]"></div>
                                
                                <div className="text-center p-8 relative z-10">
                                    <div className="text-6xl mb-4 transform hover:scale-110 transition duration-300">👑</div>
                                    <div className="text-2xl font-black text-white mb-2">Digital Sampot</div>
                                    <div className="text-cyan-400 font-medium">NFT Ready • AR Compatible</div>
                                    <div className="flex justify-center space-x-2 mt-4">
                                        <span className="bg-cyan-500 text-gray-900 text-xs px-2 py-1 rounded-full font-bold">3D</span>
                                        <span className="bg-purple-500 text-white text-xs px-2 py-1 rounded-full font-bold">AI</span>
                                        <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full font-bold">WEB3</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        {/* Floating Tech Elements */}
                        <div className="absolute -top-6 -left-6 w-20 h-20 bg-cyan-500/20 backdrop-blur-sm rounded-2xl rotate-12 animate-float border border-cyan-500/30 flex items-center justify-center">
                            <span className="text-2xl">🤖</span>
                        </div>
                        <div className="absolute -bottom-6 -right-6 w-16 h-16 bg-purple-500/20 backdrop-blur-sm rounded-2xl -rotate-12 animate-float animation-delay-2000 border border-purple-500/30 flex items-center justify-center">
                            <span className="text-xl">🎯</span>
                        </div>
                        <div className="absolute top-1/2 -right-8 w-12 h-12 bg-green-500/20 backdrop-blur-sm rounded-xl rotate-45 animate-float animation-delay-3000 border border-green-500/30 flex items-center justify-center">
                            <span className="text-lg">⚡</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
                <div className="animate-bounce">
                    <div className="w-6 h-10 border-2 border-cyan-400 rounded-full flex justify-center">
                        <div className="w-1 h-3 bg-cyan-400 rounded-full mt-2 animate-pulse"></div>
                    </div>
                </div>
            </div>

            {/* Binary Code Animation */}
            <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black/50 to-transparent overflow-hidden">
                <div className="animate-marquee whitespace-nowrap text-cyan-400/20 font-mono text-sm">
                    01001011 01001000 01001101 01000101 01010010 00100000 01000110 01000001 01010011 01001000 01001001 01001111 01001110 
                </div>
            </div>
        </section>
    )
}

export default Hero;