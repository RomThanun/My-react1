// src/pages/PageContact.js
import React, { useState } from 'react';

const PageContact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState({});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    
    // Show success modal
    setModalContent({
      title: "Message Sent Successfully!",
      message: "Thank you for your message! Our AI fashion team will get back to you within 24 hours.",
      type: "success"
    });
    setIsModalOpen(true);
    
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const openContactModal = (type) => {
    const modals = {
      email: {
        title: "Email Support",
        message: "Our AI-powered email system will route your message to the appropriate team member. Expected response time: 24 hours.",
        details: "📧 info@khmer.tech",
        type: "info"
      },
      phone: {
        title: "Phone Support",
        message: "Speak directly with our fashion technology specialists. Available Monday to Friday, 9AM-6PM (GMT+7).",
        details: "📱 +855 123 456 789",
        type: "info"
      },
      visit: {
        title: "Visit Our Studio",
        message: "Experience our AI fashion technology firsthand. Schedule a visit to our innovation lab in Phnom Penh.",
        details: "📍 123 Innovation Street, Phnom Penh, Cambodia",
        type: "info"
      }
    };
    
    setModalContent(modals[type]);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  // Social media modal data
  const socialMedia = [
    { icon: "📸", name: "Instagram", handle: "@khmer.tech", url: "#", description: "Behind-the-scenes of AI fashion design" },
    { icon: "📘", name: "Facebook", handle: "Khmer Tech Fashion", url: "#", description: "Community updates and events" },
    { icon: "🐦", name: "Twitter", handle: "@khmertech", url: "#", description: "Real-time innovation updates" },
    { icon: "💼", name: "LinkedIn", handle: "Khmer Tech", url: "#", description: "Professional network and careers" },
    { icon: "🎬", name: "TikTok", handle: "@khmer.tech", url: "#", description: "AI fashion showcases and tutorials" }
  ];

  const openSocialModal = (social) => {
    setModalContent({
      title: social.name,
      message: social.description,
      details: `Follow us: ${social.handle}`,
      type: "social",
      icon: social.icon
    });
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-cyan-900">
      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="flex flex-col lg:flex-row items-center justify-between mb-12 lg:mb-20 py-8 lg:py-16">
          <div className="lg:w-1/2 mb-8 lg:mb-0 text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight">
              Get In <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">Touch</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-300 mb-8 leading-relaxed max-w-2xl">
              Where tradition meets technology. Let's create the future of fashion together.
            </p>
            
            <div className="flex flex-wrap gap-6 sm:gap-8 justify-center lg:justify-start">
              <div className="text-center">
                <div className="text-2xl sm:text-3xl text-cyan-400 font-black mb-2">24h</div>
                <p className="text-gray-400 text-sm">Response Time</p>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl text-purple-400 font-black mb-2">100%</div>
                <p className="text-gray-400 text-sm">AI Powered</p>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl text-cyan-400 font-black mb-2">2024+</div>
                <p className="text-gray-400 text-sm">Fashion Innovations</p>
              </div>
            </div>
          </div>
          
          <div className="lg:w-1/2 flex flex-wrap justify-center gap-4">
            {[
              { icon: "👑", text: "Traditional Craftsmanship" },
              { icon: "🤖", text: "AI Fashion Tech" },
              { icon: "🎨", text: "Custom Designs" }
            ].map((card, index) => (
              <div 
                key={index}
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 text-center w-36 hover:scale-105 transition-transform duration-300 cursor-pointer"
                onClick={() => openContactModal('email')}
              >
                <div className="text-3xl mb-3">{card.icon}</div>
                <p className="text-gray-300 text-sm font-medium">{card.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Main Contact Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-12 lg:mb-20">
          {/* Contact Form */}
          <div className="bg-white/5 backdrop-blur-sm border border-white/20 rounded-3xl p-6 lg:p-8">
            <div className="mb-8">
              <h2 className="text-3xl lg:text-4xl font-black text-white mb-3">
                Send <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Message</span>
              </h2>
              <p className="text-gray-400">Let's discuss your fashion innovation needs</p>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6">
                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your full name"
                    className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="your.email@example.com"
                    className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">
                  Subject
                </label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                >
                  <option value="" className="bg-gray-800">Select a topic</option>
                  <option value="ai-fashion" className="bg-gray-800">AI Fashion Design</option>
                  <option value="traditional" className="bg-gray-800">Traditional Wear</option>
                  <option value="smart-wear" className="bg-gray-800">Smart Wearables</option>
                  <option value="custom" className="bg-gray-800">Custom Design</option>
                  <option value="other" className="bg-gray-800">Other</option>
                </select>
              </div>
              
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">
                  Your Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  placeholder="Tell us about your fashion vision..."
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300 resize-vertical"
                ></textarea>
              </div>
              
              <button 
                type="submit" 
                className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-3"
              >
                <span>Send Message</span>
                <div className="text-lg">→</div>
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl lg:text-4xl font-black text-white mb-3">
                Contact <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Information</span>
              </h2>
              <p className="text-gray-400">Multiple ways to reach us</p>
            </div>
            
            <div className="space-y-4">
              {[
                {
                  icon: "📧",
                  title: "Email Us",
                  detail: "info@khmer.tech",
                  subtitle: "AI Fashion Department",
                  type: "email"
                },
                {
                  icon: "📱",
                  title: "Call Us",
                  detail: "+855 123 456 789",
                  subtitle: "Mon-Fri, 9AM-6PM (GMT+7)",
                  type: "phone"
                },
                {
                  icon: "📍",
                  title: "Visit Us",
                  detail: "123 Innovation Street",
                  subtitle: "Phnom Penh, Cambodia",
                  type: "visit"
                }
              ].map((contact, index) => (
                <div 
                  key={index}
                  className="bg-white/5 backdrop-blur-sm border border-white/20 rounded-2xl p-6 hover:border-cyan-400/50 transition-all duration-300 cursor-pointer transform hover:scale-105"
                  onClick={() => openContactModal(contact.type)}
                >
                  <div className="flex items-center gap-4 lg:gap-6">
                    <div className="text-2xl lg:text-3xl w-12 h-12 lg:w-16 lg:h-16 flex items-center justify-center bg-white/10 rounded-2xl">
                      {contact.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg lg:text-xl font-bold text-white mb-1">{contact.title}</h3>
                      <p className="text-cyan-400 font-semibold text-sm lg:text-base mb-1">{contact.detail}</p>
                      <span className="text-gray-400 text-xs lg:text-sm">{contact.subtitle}</span>
                    </div>
                    <div className="text-gray-400 text-lg">→</div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="bg-white/5 backdrop-blur-sm border border-white/20 rounded-2xl p-6">
              <h3 className="text-lg font-bold text-white mb-4 text-center lg:text-left">Follow Our Innovation</h3>
              <div className="flex flex-wrap justify-center lg:justify-start gap-3">
                {socialMedia.map((social, index) => (
                  <button
                    key={index}
                    onClick={() => openSocialModal(social)}
                    className="w-12 h-12 lg:w-14 lg:h-14 bg-white/10 hover:bg-white/20 border border-white/20 rounded-2xl flex items-center justify-center text-lg lg:text-xl transition-all duration-300 transform hover:scale-110 hover:border-cyan-400/50"
                  >
                    {social.icon}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Tech Features */}
        <div className="bg-white/5 backdrop-blur-sm border border-white/20 rounded-3xl p-8 lg:p-12 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {[
              { icon: "🤖", title: "AI Design Assistant", description: "Get personalized fashion recommendations powered by our AI technology" },
              { icon: "⚡", title: "Fast Response", description: "24-hour response time with our smart routing system" },
              { icon: "🔒", title: "Secure & Private", description: "256-bit encryption for all your design concepts and communications" }
            ].map((feature, index) => (
              <div 
                key={index}
                className="bg-white/5 border border-white/20 rounded-2xl p-6 lg:p-8 text-center hover:border-cyan-400/50 transition-all duration-300 transform hover:scale-105 cursor-pointer"
                onClick={() => openContactModal('email')}
              >
                <div className="text-4xl lg:text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl lg:text-2xl font-bold text-white mb-3 lg:mb-4">{feature.title}</h3>
                <p className="text-gray-300 text-sm lg:text-base leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-gray-900 border border-white/20 rounded-3xl max-w-md w-full p-6 lg:p-8 transform animate-scale-in">
            <div className="text-center">
              <div className="text-4xl lg:text-5xl mb-4">
                {modalContent.icon || (modalContent.type === "success" ? "🎉" : "💡")}
              </div>
              <h3 className="text-2xl lg:text-3xl font-black text-white mb-3">
                {modalContent.title}
              </h3>
              <p className="text-gray-300 mb-4 leading-relaxed">
                {modalContent.message}
              </p>
              {modalContent.details && (
                <p className="text-cyan-400 font-semibold text-lg mb-6">
                  {modalContent.details}
                </p>
              )}
              <button
                onClick={closeModal}
                className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-bold py-3 px-6 rounded-xl hover:from-cyan-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105"
              >
                Got It!
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PageContact;