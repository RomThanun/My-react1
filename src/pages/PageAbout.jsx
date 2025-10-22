import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const PageAbout = () => {
    const [selectedMember, setSelectedMember] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const teamMembers = [
        {
            id: 1,
            name: "Sophia Chen",
            role: "Founder & CEO",
            description: "Tech fashion visionary with 10+ years in wearable technology and AI integration. Passionate about creating clothing that enhances human capabilities while being environmentally conscious.",
            image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face",
            specialties: ["AI Fashion", "Tech Integration", "Business Strategy"],
            social: { linkedin: "#", twitter: "#" },
            fullBio: "Sophia founded the company with a vision to bridge the gap between fashion and technology. With a background in computer science and fashion design, she leads our mission to create intelligent clothing that makes a positive impact."
        },
        {
            id: 2,
            name: "Marcus Rodriguez",
            role: "Head of Technology",
            description: "Expert in smart fabrics and IoT systems with background in electrical engineering.",
            image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
            specialties: ["IoT Systems", "Smart Fabrics", "Hardware Development"],
            social: { linkedin: "#", twitter: "#" },
            fullBio: "Marcus brings 8 years of experience in wearable technology and IoT systems. He leads our technical team in developing cutting-edge smart fabric solutions."
        },
        {
            id: 3,
            name: "Aisha Patel",
            role: "Creative Director",
            description: "Fusion artist combining traditional craftsmanship with futuristic design elements.",
            image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face",
            specialties: ["Fashion Design", "Cultural Fusion", "Visual Arts"],
            social: { linkedin: "#", instagram: "#" },
            fullBio: "Aisha's unique background in traditional textiles and modern design helps create our signature fusion aesthetic that celebrates cultural diversity."
        },
        {
            id: 4,
            name: "David Kim",
            role: "Lead Developer",
            description: "Full-stack developer specializing in AR/VR experiences and mobile applications.",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
            specialties: ["AR/VR Development", "Mobile Apps", "UI/UX Design"],
            social: { linkedin: "#", github: "#" },
            fullBio: "David leads our digital experiences team, creating seamless AR/VR integrations and mobile applications that complement our smart clothing line."
        }
    ];

    const milestones = [
        { year: "2020", event: "Company Founded", description: "Started with vision to merge fashion with technology" },
        { year: "2021", event: "First AI Collection", description: "Launched groundbreaking AI-powered clothing line" },
        { year: "2022", event: "International Expansion", description: "Expanded to 15+ countries worldwide" },
        { year: "2023", event: "Tech Innovation Award", description: "Received Global Tech Fashion Innovation Award" },
        { year: "2024", event: "Sustainable Initiative", description: "Launched eco-friendly smart fabric program" }
    ];

    const values = [
        {
            icon: "🚀",
            title: "Innovation",
            description: "Pushing boundaries of what's possible in fashion technology"
        },
        {
            icon: "🌱",
            title: "Sustainability",
            description: "Creating eco-friendly techwear for a better future"
        },
        {
            icon: "🤝",
            title: "Community",
            description: "Building a global community of tech fashion enthusiasts"
        },
        {
            icon: "💎",
            title: "Quality",
            description: "Uncompromising quality in every stitch and circuit"
        }
    ];

    const openModal = (member) => {
        setSelectedMember(member);
        setIsModalOpen(true);
        document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setSelectedMember(null);
        document.body.style.overflow = 'unset';
    };

    return (
        <div className="min-h-screen bg-gray-900 pt-16 md:pt-20">
            {/* Background Elements */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-purple-900/30 to-cyan-900/20"></div>
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]"></div>
            
            {/* Ambient Lights */}
            <div className="absolute top-0 left-0 w-48 h-48 md:w-72 md:h-72 bg-purple-600 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-pulse"></div>
            <div className="absolute bottom-0 right-0 w-48 h-48 md:w-72 md:h-72 bg-cyan-600 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-pulse delay-1000"></div>

            <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
                {/* Hero Section */}
                <div className="text-center mb-12 md:mb-20">
                    <div className="inline-flex items-center space-x-2 bg-white/5 backdrop-blur-xl rounded-2xl px-4 py-3 border border-white/10 mb-6">
                        <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                        <span className="text-sm font-medium text-white">🌟 OUR STORY & MISSION</span>
                    </div>
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-6">
                        ABOUT US
                        <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent block mt-2">
                            REDEFINING FASHION
                        </span>
                    </h1>
                    <p className="text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto font-light leading-relaxed px-4">
                        We are pioneers in the fusion of cutting-edge technology and fashion design. 
                        Our mission is to create intelligent clothing that enhances lives, expresses individuality, 
                        and pushes the boundaries of what wearable technology can achieve.
                    </p>
                </div>

                {/* Mission & Vision */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 mb-12 md:mb-20">
                    <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-6 md:p-8 border border-white/10">
                        <div className="text-4xl mb-4">🎯</div>
                        <h3 className="text-2xl font-black text-white mb-4">Our Mission</h3>
                        <p className="text-gray-400 leading-relaxed">
                            To democratize smart fashion by creating accessible, innovative, and sustainable 
                            techwear that empowers individuals to express their unique identity while staying 
                            connected in our digital world.
                        </p>
                    </div>
                    <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-6 md:p-8 border border-white/10">
                        <div className="text-4xl mb-4">🔭</div>
                        <h3 className="text-2xl font-black text-white mb-4">Our Vision</h3>
                        <p className="text-gray-400 leading-relaxed">
                            We envision a future where clothing is not just fabric, but an intelligent 
                            companion that adapts, communicates, and enhances human capabilities while 
                            respecting our planet and celebrating cultural diversity.
                        </p>
                    </div>
                </div>

                {/* Values Section */}
                <div className="mb-12 md:mb-20">
                    <h2 className="text-3xl sm:text-4xl font-black text-white text-center mb-8 md:mb-12">Our Values</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                        {values.map((value, index) => (
                            <div key={index} className="group text-center bg-white/5 backdrop-blur-sm rounded-3xl p-4 md:p-6 border border-white/10 hover:border-cyan-500/30 transition-all duration-500">
                                <div className="text-4xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                                    {value.icon}
                                </div>
                                <h3 className="text-xl font-black text-white mb-3">{value.title}</h3>
                                <p className="text-gray-400 text-sm leading-relaxed">
                                    {value.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Timeline Section */}
                <div className="mb-12 md:mb-20">
                    <h2 className="text-3xl sm:text-4xl font-black text-white text-center mb-8 md:mb-12">Our Journey</h2>
                    <div className="relative">
                        {/* Timeline Line - Hidden on mobile, visible on medium+ */}
                        <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-cyan-500 to-purple-500 rounded-full"></div>
                        
                        {/* Milestones */}
                        <div className="space-y-8 md:space-y-12">
                            {milestones.map((milestone, index) => (
                                <div key={index} className="relative">
                                    <div className="flex flex-col md:flex-row items-center">
                                        {/* Content */}
                                        <div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'md:pr-8 md:text-right' : 'md:pl-8'} mb-4 md:mb-0`}>
                                            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-cyan-500/30 transition-all duration-500">
                                                <div className="text-cyan-400 font-black text-2xl mb-2">{milestone.year}</div>
                                                <h3 className="text-white font-black text-lg mb-2">{milestone.event}</h3>
                                                <p className="text-gray-400 text-sm">{milestone.description}</p>
                                            </div>
                                        </div>
                                        
                                        {/* Dot - Hidden on mobile, visible on medium+ */}
                                        <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-cyan-500 rounded-full border-4 border-gray-900 z-10"></div>
                                        
                                        {/* Spacer for opposite side */}
                                        <div className="hidden md:block w-1/2"></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Team Section */}
                <div className="mb-12 md:mb-20">
                    <h2 className="text-3xl sm:text-4xl font-black text-white text-center mb-4">Meet Our Team</h2>
                    <p className="text-gray-400 text-center mb-8 md:mb-12 max-w-2xl mx-auto px-4">
                        Passionate innovators, designers, and engineers working together to create 
                        the future of fashion technology.
                    </p>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                        {teamMembers.map(member => (
                            <div 
                                key={member.id} 
                                className="group text-center bg-white/5 backdrop-blur-sm rounded-3xl p-4 md:p-6 border border-white/10 hover:border-cyan-500/30 transition-all duration-500 transform hover:scale-105 cursor-pointer"
                                onClick={() => openModal(member)}
                            >
                                <div className="relative mb-4">
                                    <img 
                                        src={member.image} 
                                        alt={member.name}
                                        className="w-20 h-20 md:w-24 md:h-24 rounded-2xl mx-auto object-cover border-2 border-white/10 group-hover:border-cyan-500/50 transition-all duration-300"
                                    />
                                    <div className="absolute -bottom-2 -right-2 w-5 h-5 md:w-6 md:h-6 bg-cyan-500 rounded-full border-2 border-gray-900"></div>
                                </div>
                                
                                <h3 className="text-lg md:text-xl font-black text-white mb-1">{member.name}</h3>
                                <div className="text-cyan-400 font-medium text-sm mb-3">{member.role}</div>
                                <p className="text-gray-400 text-xs md:text-sm mb-4 leading-relaxed line-clamp-3">
                                    {member.description}
                                </p>
                                
                                <div className="flex flex-wrap justify-center gap-1 md:gap-2 mb-4">
                                    {member.specialties.map((specialty, index) => (
                                        <span key={index} className="text-xs bg-cyan-500/20 text-cyan-400 px-2 py-1 rounded-full border border-cyan-500/30">
                                            {specialty}
                                        </span>
                                    ))}
                                </div>
                                
                                <div className="flex justify-center space-x-3">
                                    <button className="text-gray-400 hover:text-cyan-400 transition-colors duration-300">
                                        <span className="text-sm">💼</span>
                                    </button>
                                    <button className="text-gray-400 hover:text-blue-400 transition-colors duration-300">
                                        <span className="text-sm">🐦</span>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* CTA Section */}
                <div className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 backdrop-blur-sm rounded-3xl border border-white/10 p-6 md:p-8 text-center">
                    <h2 className="text-2xl sm:text-3xl font-black text-white mb-4">
                        READY TO JOIN THE FASHION REVOLUTION?
                    </h2>
                    <p className="text-gray-400 text-base md:text-lg mb-6 max-w-2xl mx-auto">
                        Be part of the movement that's transforming how we think about clothing and technology.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center items-center">
                        <Link to="/shirts">
                            <button className="group bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-6 py-3 md:px-8 md:py-4 rounded-2xl font-black text-base md:text-lg hover:from-cyan-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 relative overflow-hidden w-full sm:w-auto">
                                <div className="absolute -inset-1 bg-cyan-500 rounded-2xl blur opacity-30 group-hover:opacity-50 transition duration-300"></div>
                                <span className="relative flex items-center space-x-3 justify-center">
                                    <span>Explore Collection</span>
                                </span>
                            </button>
                        </Link>
                        
                        <Link to="/services">
                            <button className="group border-2 border-cyan-500 text-cyan-400 px-6 py-3 md:px-8 md:py-4 rounded-2xl font-black text-base md:text-lg hover:bg-cyan-500 hover:text-white transform hover:scale-105 transition-all duration-300 w-full sm:w-auto">
                                <span className="flex items-center space-x-3 justify-center">
                                    <span>Our Services</span>
                                </span>
                            </button>
                        </Link>
                    </div>
                </div>
            </div>

            {/* Team Member Modal */}
            {isModalOpen && selectedMember && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
                    <div 
                        className="relative bg-gray-900 rounded-3xl border border-white/20 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Close Button */}
                        <button
                            onClick={closeModal}
                            className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors duration-300 z-10 bg-gray-800 rounded-full p-2"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>

                        {/* Modal Content */}
                        <div className="p-6 md:p-8">
                            <div className="flex flex-col md:flex-row items-center md:items-start gap-6 mb-6">
                                <img
                                    src={selectedMember.image}
                                    alt={selectedMember.name}
                                    className="w-32 h-32 md:w-40 md:h-40 rounded-2xl object-cover border-2 border-cyan-500/50"
                                />
                                <div className="text-center md:text-left">
                                    <h3 className="text-2xl md:text-3xl font-black text-white mb-2">
                                        {selectedMember.name}
                                    </h3>
                                    <div className="text-cyan-400 font-medium text-lg mb-4">
                                        {selectedMember.role}
                                    </div>
                                    <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                                        {selectedMember.specialties.map((specialty, index) => (
                                            <span
                                                key={index}
                                                className="text-sm bg-cyan-500/20 text-cyan-400 px-3 py-1 rounded-full border border-cyan-500/30"
                                            >
                                                {specialty}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <h4 className="text-white font-black text-lg mb-2">About</h4>
                                    <p className="text-gray-400 leading-relaxed">
                                        {selectedMember.fullBio}
                                    </p>
                                </div>

                                <div>
                                    <h4 className="text-white font-black text-lg mb-2">Contact</h4>
                                    <div className="flex space-x-4">
                                        {Object.entries(selectedMember.social).map(([platform, url]) => (
                                            <a
                                                key={platform}
                                                href={url}
                                                className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 capitalize"
                                            >
                                                {platform}
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PageAbout;