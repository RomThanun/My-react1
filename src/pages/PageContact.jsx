// src/pages/PageContact.js
import React, { useState } from 'react';

const PageContact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We\'ll get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const pageStyle = {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #0c0c0c 0%, #1a1a1a 50%, #2d2d2d 100%)',
    color: '#ffffff',
    fontFamily: 'Arial, sans-serif'
  };

  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '2rem'
  };

  const heroStyle = {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    alignItems: 'center',
    padding: '4rem 0',
    gap: '3rem'
  };

  const heroTitleStyle = {
    fontSize: '3.5rem',
    fontWeight: '800',
    background: 'linear-gradient(135deg, #ffffff 0%, #888888 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    marginBottom: '1rem',
    lineHeight: '1.1'
  };

  const cardStyle = {
    background: 'rgba(255, 255, 255, 0.1)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    borderRadius: '20px',
    padding: '1.5rem',
    textAlign: 'center',
    width: '140px',
    margin: '1rem'
  };

  const formStyle = {
    background: 'rgba(255, 255, 255, 0.05)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '20px',
    padding: '2.5rem'
  };

  const inputStyle = {
    width: '100%',
    padding: '1rem',
    background: 'rgba(255, 255, 255, 0.1)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    borderRadius: '10px',
    color: '#ffffff',
    fontSize: '1rem',
    marginBottom: '1.5rem'
  };

  const buttonStyle = {
    width: '100%',
    background: 'linear-gradient(135deg, #007bff 0%, #00d4ff 100%)',
    color: 'white',
    border: 'none',
    padding: '1.2rem 2rem',
    borderRadius: '10px',
    fontSize: '1.1rem',
    fontWeight: '600',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '1rem'
  };

  const contactMethodStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '1.5rem',
    padding: '1.5rem',
    background: 'rgba(255, 255, 255, 0.05)',
    borderRadius: '15px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    marginBottom: '1rem'
  };

  return (
    <div style={pageStyle}>
      <div style={containerStyle}>
        {/* Hero Section */}
        <div style={heroStyle}>
          <div>
            <h1 style={heroTitleStyle}>Get In Touch</h1>
            <p style={{ fontSize: '1.3rem', color: '#cccccc', marginBottom: '3rem', lineHeight: '1.6' }}>
              Where tradition meets technology. Let's create the future of fashion together.
            </p>
            
            <div style={{ display: 'flex', gap: '2rem' }}>
              <div>
                <h3 style={{ fontSize: '2rem', color: '#007bff', marginBottom: '0.5rem' }}>24h</h3>
                <p style={{ color: '#888', fontSize: '0.9rem' }}>Response Time</p>
              </div>
              <div>
                <h3 style={{ fontSize: '2rem', color: '#007bff', marginBottom: '0.5rem' }}>100%</h3>
                <p style={{ color: '#888', fontSize: '0.9rem' }}>AI Powered</p>
              </div>
              <div>
                <h3 style={{ fontSize: '2rem', color: '#007bff', marginBottom: '0.5rem' }}>2024+</h3>
                <p style={{ color: '#888', fontSize: '0.9rem' }}>Fashion Innovations</p>
              </div>
            </div>
          </div>
          
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
            <div style={cardStyle}>
              <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>👑</div>
              <p style={{ margin: 0, fontSize: '0.8rem' }}>Traditional Craftsmanship</p>
            </div>
            <div style={cardStyle}>
              <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🤖</div>
              <p style={{ margin: 0, fontSize: '0.8rem' }}>AI Fashion Tech</p>
            </div>
            <div style={cardStyle}>
              <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🎨</div>
              <p style={{ margin: 0, fontSize: '0.8rem' }}>Custom Designs</p>
            </div>
          </div>
        </div>

        {/* Main Contact Section */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', padding: '4rem 0' }}>
          {/* Contact Form */}
          <div style={formStyle}>
            <div style={{ marginBottom: '2rem' }}>
              <h2 style={{ 
                fontSize: '2.5rem', 
                marginBottom: '0.5rem',
                background: 'linear-gradient(135deg, #007bff 0%, #00d4ff 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>
                Send Message
              </h2>
              <p style={{ color: '#888' }}>Let's discuss your fashion innovation needs</p>
            </div>
            
            <form onSubmit={handleSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: '#cccccc', fontSize: '0.9rem' }}>
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your full name"
                    style={inputStyle}
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: '#cccccc', fontSize: '0.9rem' }}>
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="your.email@example.com"
                    style={inputStyle}
                  />
                </div>
              </div>
              
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: '#cccccc', fontSize: '0.9rem' }}>
                  Subject
                </label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  style={inputStyle}
                >
                  <option value="">Select a topic</option>
                  <option value="ai-fashion">AI Fashion Design</option>
                  <option value="traditional">Traditional Wear</option>
                  <option value="smart-wear">Smart Wearables</option>
                  <option value="custom">Custom Design</option>
                  <option value="other">Other</option>
                </select>
              </div>
              
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: '#cccccc', fontSize: '0.9rem' }}>
                  Your Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  placeholder="Tell us about your fashion vision..."
                  style={{...inputStyle, resize: 'vertical'}}
                ></textarea>
              </div>
              
              <button type="submit" style={buttonStyle}>
                <span>Send Message</span>
                <div>→</div>
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div>
            <div style={{ marginBottom: '3rem' }}>
              <h2 style={{ 
                fontSize: '2.5rem', 
                marginBottom: '0.5rem',
                background: 'linear-gradient(135deg, #ff6b6b 0%, #ffa500 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>
                Contact Information
              </h2>
              <p style={{ color: '#888' }}>Multiple ways to reach us</p>
            </div>
            
            <div style={{ marginBottom: '3rem' }}>
              <div style={contactMethodStyle}>
                <div style={{ fontSize: '2rem', width: '60px', height: '60px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255, 255, 255, 0.1)', borderRadius: '50%' }}>
                  📧
                </div>
                <div>
                  <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.1rem' }}>Email Us</h3>
                  <p style={{ margin: '0 0 0.25rem 0', fontSize: '1rem', color: '#007bff', fontWeight: '600' }}>info@khmer.tech</p>
                  <span style={{ fontSize: '0.8rem', color: '#888' }}>AI Fashion Department</span>
                </div>
              </div>
              
              <div style={contactMethodStyle}>
                <div style={{ fontSize: '2rem', width: '60px', height: '60px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255, 255, 255, 0.1)', borderRadius: '50%' }}>
                  📱
                </div>
                <div>
                  <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.1rem' }}>Call Us</h3>
                  <p style={{ margin: '0 0 0.25rem 0', fontSize: '1rem', color: '#007bff', fontWeight: '600' }}>+855 123 456 789</p>
                  <span style={{ fontSize: '0.8rem', color: '#888' }}>Mon-Fri, 9AM-6PM</span>
                </div>
              </div>
              
              <div style={contactMethodStyle}>
                <div style={{ fontSize: '2rem', width: '60px', height: '60px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255, 255, 255, 0.1)', borderRadius: '50%' }}>
                  📍
                </div>
                <div>
                  <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.1rem' }}>Visit Us</h3>
                  <p style={{ margin: '0 0 0.25rem 0', fontSize: '1rem', color: '#007bff', fontWeight: '600' }}>123 Innovation Street</p>
                  <span style={{ fontSize: '0.8rem', color: '#888' }}>Phnom Penh, Cambodia</span>
                </div>
              </div>
            </div>
            
            <div>
              <h3 style={{ marginBottom: '1rem', color: '#cccccc' }}>Follow Our Innovation</h3>
              <div style={{ display: 'flex', gap: '1rem' }}>
                {['📸', '📘', '🐦', '💼', '🎬'].map((icon, index) => (
                  <a key={index} href="#" style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '50px',
                    height: '50px',
                    background: 'rgba(255, 255, 255, 0.1)',
                    borderRadius: '50%',
                    fontSize: '1.2rem',
                    textDecoration: 'none'
                  }}>
                    {icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Tech Features */}
        <div style={{ padding: '4rem 0', background: 'rgba(0, 123, 255, 0.05)', borderRadius: '20px', marginTop: '2rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', padding: '0 2rem' }}>
            <div style={{ background: 'rgba(255, 255, 255, 0.05)', border: '1px solid rgba(255, 255, 255, 0.1)', borderRadius: '20px', padding: '2.5rem 2rem', textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>🤖</div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>AI Design Assistant</h3>
              <p style={{ color: '#cccccc', lineHeight: '1.6' }}>Get personalized fashion recommendations powered by our AI technology</p>
            </div>
            
            <div style={{ background: 'rgba(255, 255, 255, 0.05)', border: '1px solid rgba(255, 255, 255, 0.1)', borderRadius: '20px', padding: '2.5rem 2rem', textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>⚡</div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Fast Response</h3>
              <p style={{ color: '#cccccc', lineHeight: '1.6' }}>24-hour response time with our smart routing system</p>
            </div>
            
            <div style={{ background: 'rgba(255, 255, 255, 0.05)', border: '1px solid rgba(255, 255, 255, 0.1)', borderRadius: '20px', padding: '2.5rem 2rem', textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>🔒</div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Secure & Private</h3>
              <p style={{ color: '#cccccc', lineHeight: '1.6' }}>256-bit encryption for all your design concepts and communications</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PageContact;