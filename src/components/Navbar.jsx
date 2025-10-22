import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const Navbar = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [searchQuery, setSearchQuery] = useState('');
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    const navigationItems = [
        { name: 'ទំព័រដើម', emoji: '🏠', path: '/', active: location.pathname === '/' },
        { name: 'Street Wear', emoji: '👕', path: '/street-wear', active: location.pathname === '/street-wear' },
        { name: 'Traditional', emoji: '🥻', path: '/traditional', active: location.pathname === '/traditional' },
        { name: 'Services', emoji: '🔧', path: '/services', active: location.pathname === '/services' },
        { name: 'Contact', emoji: '📞', path: '/contact', active: location.pathname === '/contact' }
    ];

    const categories = [
        'Sampot Tech', 'Smart Hol', 'Digital Phamuong', 
        'NFT Wear', 'AR Try-On', 'Eco Fabric'
    ];

    // Handle scroll effect
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu when route changes
    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [location.pathname]);

    // Close search when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (isSearchOpen && !event.target.closest('.search-container')) {
                setIsSearchOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [isSearchOpen]);

    const handleSearch = (e) => {
        if (e) e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
            setIsSearchOpen(false);
            setSearchQuery('');
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    };

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    return (
        <>
            <nav className={`bg-gray-900 relative overflow-hidden border-b border-white/10 transition-all duration-300 ${
                isScrolled ? 'py-2' : 'py-0'
            } sticky top-0 z-50`}>
                {/* Animated Background */}
                <div className="absolute inset-0 bg-gradient-to-r from-purple-900/20 via-transparent to-cyan-900/20 animate-pulse"></div>
                
                {/* Grid Pattern */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]"></div>

                <div className="relative z-10">
                    {/* Top Bar */}
                    <div className="border-b border-white/10">
                        <div className="container mx-auto px-4 py-2">
                            <div className="flex items-center justify-between text-sm">
                                <div className="flex items-center space-x-4 md:space-x-6">
                                    <span className="flex items-center space-x-2 text-cyan-400">
                                        <div className="w-2 h-2 bg-cyan-400 rounded-full animate-ping"></div>
                                        <span className="text-white/80 text-xs md:text-sm">🚚 ដឹកជញ្ជូនឥតគិតថ្លៃ</span>
                                    </span>
                                    <span className="text-white/60 hidden md:inline">|</span>
                                    <span className="text-white/80 hidden md:flex items-center space-x-2">
                                        <span>⚡</span>
                                        <span className="text-xs md:text-sm">ត្រៀមដឹក ២៤ម៉ោង</span>
                                    </span>
                                </div>
                                <div className="flex items-center space-x-3 md:space-x-4">
                                    <button className="text-white/60 hover:text-cyan-400 transition-all duration-300 text-xs uppercase tracking-widest">
                                        ចូលគណនី
                                    </button>
                                    <span className="text-white/30 hidden sm:inline">|</span>
                                    <div className="flex items-center space-x-2 bg-white/5 px-2 md:px-3 py-1 rounded-full">
                                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                                        <span className="text-white/80 text-xs">Online</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Main Navigation */}
                    <div className="container mx-auto px-4 py-3 md:py-4">
                        <div className="flex items-center justify-between">
                            {/* Logo */}
                            <Link to="/" className="flex items-center space-x-3 md:space-x-4 group cursor-pointer">
                                <div className="relative">
                                    <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-xl md:rounded-2xl flex items-center justify-center transform group-hover:rotate-180 transition-transform duration-500">
                                        <span className="text-white font-bold text-base md:text-lg">ខ</span>
                                    </div>
                                    <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-xl md:rounded-2xl blur opacity-30 group-hover:opacity-70 transition duration-300"></div>
                                </div>
                                <div>
                                    <h1 className="text-xl md:text-2xl font-black bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                                        KHMER<span className="text-white">.TECH</span>
                                    </h1>
                                    <p className="text-white/40 text-xs font-mono hidden sm:block">next_gen_fashion</p>
                                </div>
                            </Link>

                            {/* Center Navigation - Desktop */}
                            <div className="hidden lg:flex items-center space-x-1 bg-white/5 backdrop-blur-xl rounded-2xl p-1 border border-white/10">
                                {navigationItems.map((item) => (
                                    <Link
                                        key={item.name}
                                        to={item.path}
                                        className={`flex items-center space-x-2 px-4 py-2 md:py-3 rounded-xl transition-all duration-300 ${
                                            item.active 
                                            ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-400 border border-cyan-500/30' 
                                            : 'text-white/70 hover:text-white hover:bg-white/5'
                                        }`}
                                    >
                                        <span className="text-sm md:text-base">{item.emoji}</span>
                                        <span className="font-medium text-sm">{item.name}</span>
                                    </Link>
                                ))}
                            </div>

                            {/* Right Actions */}
                            <div className="flex items-center space-x-2 md:space-x-3">
                                {/* Search Button */}
                                <button 
                                    onClick={() => setIsSearchOpen(!isSearchOpen)}
                                    className="p-2 md:p-3 rounded-xl md:rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-500/30 transition-all duration-300 group relative"
                                >
                                    <span className="text-lg md:text-xl">🔍</span>
                                    <div className="absolute -inset-1 bg-cyan-500 rounded-xl md:rounded-2xl blur opacity-0 group-hover:opacity-20 transition duration-300"></div>
                                </button>

                                {/* Wishlist */}
                                <button className="p-2 md:p-3 rounded-xl md:rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-pink-500/30 transition-all duration-300 group relative">
                                    <span className="text-lg md:text-xl">❤️</span>
                                    <span className="absolute -top-1 -right-1 md:-top-2 md:-right-2 bg-pink-500 text-white text-xs rounded-full w-4 h-4 md:w-6 md:h-6 flex items-center justify-center font-bold border-2 border-gray-900">
                                        3
                                    </span>
                                </button>

                                {/* Cart */}
                                <button className="p-2 md:p-3 rounded-xl md:rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 transition-all duration-300 group relative transform hover:scale-105">
                                    <span className="text-lg md:text-xl">🛒</span>
                                    <span className="absolute -top-1 -right-1 md:-top-2 md:-right-2 bg-white text-gray-900 text-xs rounded-full w-4 h-4 md:w-6 md:h-6 flex items-center justify-center font-bold border-2 border-gray-900">
                                        2
                                    </span>
                                    <div className="absolute -inset-1 bg-cyan-500 rounded-xl md:rounded-2xl blur opacity-30 group-hover:opacity-50 transition duration-300"></div>
                                </button>

                                {/* Mobile Menu Button */}
                                <button 
                                    onClick={toggleMobileMenu}
                                    className="lg:hidden p-2 md:p-3 rounded-xl md:rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all duration-300"
                                >
                                    <span className="text-lg md:text-xl">{isMobileMenuOpen ? '✕' : '☰'}</span>
                                </button>
                            </div>
                        </div>

                        {/* Search Bar - Toggleable */}
                        {isSearchOpen && (
                            <div className="mt-4 animate-fade-in search-container">
                                <div className="relative group max-w-2xl mx-auto">
                                    <input
                                        type="text"
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        onKeyPress={handleKeyPress}
                                        placeholder="⌨️ ស្វែងរក AI fashion, tech wear, digital traditional..."
                                        className="w-full px-4 md:px-6 py-3 md:py-4 pl-10 md:pl-12 pr-6 bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl md:rounded-2xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-all duration-300 group-hover:bg-white/15 text-sm md:text-base"
                                    />
                                    <span className="absolute left-3 md:left-4 top-1/2 transform -translate-y-1/2 text-lg md:text-xl">🚀</span>
                                    <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex space-x-2">
                                        <button 
                                            onClick={handleSearch}
                                            className="px-3 md:px-4 py-1 md:py-2 bg-gradient-to-r from-cyan-500 to-purple-600 text-white rounded-lg md:rounded-xl hover:from-cyan-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 text-xs md:text-sm font-medium"
                                        >
                                            AI Search
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Category Bar - Desktop */}
                        <div className="hidden md:flex items-center justify-center space-x-6 lg:space-x-8 pt-4 md:pt-6 mt-4 border-t border-white/10">
                            {categories.map((category) => (
                                <Link
                                    key={category}
                                    to={`/category/${category.toLowerCase().replace(' ', '-')}`}
                                    className="text-white/60 hover:text-cyan-400 text-xs font-medium uppercase tracking-widest transition-all duration-300 hover:scale-105"
                                >
                                    {category}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Ambient Light */}
                <div className="absolute top-0 left-0 w-72 h-72 bg-purple-600 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-pulse"></div>
                <div className="absolute bottom-0 right-0 w-72 h-72 bg-cyan-600 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-pulse delay-1000"></div>
            </nav>

            {/* Mobile Menu Overlay */}
            {isMobileMenuOpen && (
                <div className="lg:hidden fixed inset-0 z-40 bg-black/80 backdrop-blur-sm">
                    <div className="fixed inset-y-0 right-0 w-80 bg-gray-900 border-l border-white/10 overflow-y-auto">
                        <div className="p-6">
                            {/* Mobile Menu Header */}
                            <div className="flex items-center justify-between mb-8">
                                <div className="flex items-center space-x-3">
                                    <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-purple-600 rounded-xl flex items-center justify-center">
                                        <span className="text-white font-bold">ខ</span>
                                    </div>
                                    <div>
                                        <h2 className="text-xl font-black text-white">KHMER.TECH</h2>
                                        <p className="text-cyan-400 text-xs">Mobile Menu</p>
                                    </div>
                                </div>
                                <button 
                                    onClick={toggleMobileMenu}
                                    className="p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300"
                                >
                                    <span className="text-xl">✕</span>
                                </button>
                            </div>

                            {/* Mobile Navigation */}
                            <div className="space-y-2 mb-8">
                                {navigationItems.map((item) => (
                                    <Link
                                        key={item.name}
                                        to={item.path}
                                        onClick={toggleMobileMenu}
                                        className={`flex items-center space-x-3 p-4 rounded-xl transition-all duration-300 ${
                                            item.active 
                                            ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-400 border border-cyan-500/30' 
                                            : 'text-white/70 hover:text-white hover:bg-white/5'
                                        }`}
                                    >
                                        <span className="text-xl">{item.emoji}</span>
                                        <span className="font-medium text-lg">{item.name}</span>
                                    </Link>
                                ))}
                            </div>

                            {/* Mobile Categories */}
                            <div className="mb-8">
                                <h3 className="text-white font-bold mb-4 text-lg">Categories</h3>
                                <div className="grid grid-cols-2 gap-2">
                                    {categories.map((category) => (
                                        <Link
                                            key={category}
                                            to={`/category/${category.toLowerCase().replace(' ', '-')}`}
                                            onClick={toggleMobileMenu}
                                            className="p-3 bg-white/5 rounded-xl text-white/70 hover:text-cyan-400 hover:bg-white/10 transition-all duration-300 text-center text-sm"
                                        >
                                            {category}
                                        </Link>
                                    ))}
                                </div>
                            </div>

                            {/* Mobile Quick Actions */}
                            <div className="space-y-3">
                                <button className="w-full flex items-center justify-center space-x-2 p-4 bg-gradient-to-r from-cyan-500 to-purple-600 text-white rounded-xl font-bold hover:from-cyan-600 hover:to-purple-700 transition-all duration-300">
                                    <span>👤</span>
                                    <span>ចូលគណនី</span>
                                </button>
                                
                                <div className="grid grid-cols-2 gap-3">
                                    <button className="p-3 bg-white/5 rounded-xl text-white/70 hover:text-cyan-400 hover:bg-white/10 transition-all duration-300 flex items-center justify-center space-x-2">
                                        <span>❤️</span>
                                        <span>Wishlist</span>
                                    </button>
                                    <button className="p-3 bg-white/5 rounded-xl text-white/70 hover:text-purple-400 hover:bg-white/10 transition-all duration-300 flex items-center justify-center space-x-2">
                                        <span>🛒</span>
                                        <span>Cart (2)</span>
                                    </button>
                                </div>
                            </div>

                            {/* Mobile Contact Info */}
                            <div className="mt-8 pt-6 border-t border-white/10">
                                <div className="space-y-3 text-sm text-white/60">
                                    <div className="flex items-center space-x-2">
                                        <span>📧</span>
                                        <span>hello@khmer.tech</span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <span>📞</span>
                                        <span>+855 123 456 789</span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <span>🕒</span>
                                        <span>24/7 Support</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Search Overlay */}
            {isSearchOpen && (
                <div 
                    className="fixed inset-0 z-30 bg-black/50 backdrop-blur-sm"
                    onClick={() => setIsSearchOpen(false)}
                ></div>
            )}
        </>
    );
};

export default Navbar;