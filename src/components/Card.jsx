import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Card = () => {
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
    const [isWishlistModalOpen, setIsWishlistModalOpen] = useState(false);
    const [activeCategory, setActiveCategory] = useState('ALL COLLECTIONS');

    const cards = [
        { 
            id: 1, 
            title: "AI Smart T-Shirt", 
            category: "SMART WEAR", 
            price: "$49", 
            oldPrice: "$79", 
            badge: "AI", 
            color: "cyan",
            image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=300&fit=crop&crop=center",
            description: "Advanced AI-optimized fabric with temperature regulation and biometric monitoring.",
            features: ["AI Temperature Control", "Biometric Sensors", "Self-Cleaning", "30-Day Battery"],
            sizes: ["S", "M", "L", "XL"],
            colors: ["Black", "Blue", "Green"],
            rating: 4.8,
            reviews: 124
        },
        { 
            id: 2, 
            title: "Quantum Jeans", 
            category: "TECH WEAR", 
            price: "$89", 
            oldPrice: "$129", 
            badge: "NEW", 
            color: "purple",
            image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=300&fit=crop&crop=center",
            description: "Smart denim with integrated sensors for optimal comfort and performance.",
            features: ["Flex Sensors", "Moisture Control", "Anti-Odor Tech", "Stretch Fabric"],
            sizes: ["28", "30", "32", "34"],
            colors: ["Dark Wash", "Black", "Light Wash"],
            rating: 4.6,
            reviews: 89
        },
        // ... (include all your cards with the same enhanced structure)
        { 
            id: 24, 
            title: "Quantum Leather Jacket", 
            category: "PREMIUM TECH", 
            price: "$279", 
            oldPrice: "$399", 
            badge: "HOT", 
            color: "cyan",
            image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=300&fit=crop&crop=center",
            description: "Premium leather jacket with quantum-inspired tech elements.",
            features: ["Smart Heating", "LED Accents", "Water Resistant", "Premium Leather"],
            sizes: ["S", "M", "L", "XL", "XXL"],
            colors: ["Black", "Brown"],
            rating: 4.8,
            reviews: 78
        }
    ];

    const getColorClasses = (color) => {
        const colors = {
            cyan: {
                badge: "bg-cyan-500 text-gray-900",
                gradient: "from-cyan-500/20 to-cyan-600/20",
                border: "border-cyan-500/30",
                text: "text-cyan-400",
                button: "from-cyan-500 to-cyan-600"
            },
            purple: {
                badge: "bg-purple-500 text-white",
                gradient: "from-purple-500/20 to-purple-600/20",
                border: "border-purple-500/30",
                text: "text-purple-400",
                button: "from-purple-500 to-purple-600"
            },
            pink: {
                badge: "bg-pink-500 text-white",
                gradient: "from-pink-500/20 to-pink-600/20",
                border: "border-pink-500/30",
                text: "text-pink-400",
                button: "from-pink-500 to-pink-600"
            }
        };
        return colors[color] || colors.cyan;
    };

    // Filter cards by active category
    const filteredCards = activeCategory === 'ALL COLLECTIONS' 
        ? cards 
        : cards.filter(card => 
            card.category === activeCategory || 
            (activeCategory === 'STREET TECH' && card.category.includes('TECH')) ||
            (activeCategory === 'DIGITAL FASHION' && card.category.includes('DIGITAL')) ||
            (activeCategory === 'ECO TECH' && card.category.includes('ECO'))
        );

    // Group filtered cards by category
    const categories = {
        "TRENDING NOW": filteredCards.slice(0, 8),
        "NEW ARRIVALS": filteredCards.slice(8, 16),
        "BEST SELLERS": filteredCards.slice(16, 24)
    };

    const openQuickView = (product) => {
        setSelectedProduct(product);
        setIsQuickViewOpen(true);
        document.body.style.overflow = 'hidden';
    };

    const closeQuickView = () => {
        setIsQuickViewOpen(false);
        setSelectedProduct(null);
        document.body.style.overflow = 'unset';
    };

    const openWishlistModal = (product) => {
        setSelectedProduct(product);
        setIsWishlistModalOpen(true);
    };

    const closeWishlistModal = () => {
        setIsWishlistModalOpen(false);
        setSelectedProduct(null);
    };

    const addToWishlist = () => {
        if (selectedProduct) {
            alert(`Added ${selectedProduct.title} to wishlist!`);
            closeWishlistModal();
        }
    };

    const addToCart = (product) => {
        alert(`Added ${product.title} to cart!`);
    };

    const categoryFilters = ['ALL COLLECTIONS', 'SMART WEAR', 'STREET TECH', 'FUTURE WEAR', 'DIGITAL FASHION', 'ECO TECH'];

    return (
        <section className="min-h-screen bg-gray-900 py-12 md:py-20 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-purple-900/30 to-cyan-900/20"></div>
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]"></div>
            
            {/* Ambient Lights */}
            <div className="absolute top-0 left-0 w-48 h-48 md:w-72 md:h-72 bg-purple-600 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-pulse"></div>
            <div className="absolute bottom-0 right-0 w-48 h-48 md:w-72 md:h-72 bg-cyan-600 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-pulse delay-1000"></div>

            <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-12 md:mb-16">
                    <div className="inline-flex items-center space-x-2 bg-white/5 backdrop-blur-xl rounded-2xl px-4 py-3 border border-white/10 mb-4 md:mb-6">
                        <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                        <span className="text-sm font-medium text-white">🚀 ULTIMATE TECH FASHION COLLECTION</span>
                    </div>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-4 md:mb-6">
                        FUTURE FASHION
                        <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent block mt-2">
                            REDEFINED
                        </span>
                    </h2>
                    <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto font-light px-4">
                        Discover the next generation of smart clothing with AI, IoT, and cutting-edge fabric technology.
                    </p>
                </div>

                {/* Category Navigation */}
                <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-8 md:mb-12 px-2">
                    {categoryFilters.map((category) => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={`px-4 py-2 md:px-6 md:py-3 backdrop-blur-sm border text-sm md:text-base rounded-2xl transition-all duration-300 font-medium ${
                                activeCategory === category
                                ? 'bg-cyan-500/20 border-cyan-500/50 text-cyan-400'
                                : 'bg-white/5 border-white/10 text-white hover:border-cyan-500/50 hover:bg-cyan-500/10'
                            }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Results Count */}
                <div className="text-center mb-8">
                    <span className="text-cyan-400 font-medium">
                        Showing {filteredCards.length} products in {activeCategory}
                    </span>
                </div>

                {/* Cards Grid by Categories */}
                {Object.entries(categories).map(([categoryName, categoryCards]) => (
                    categoryCards.length > 0 && (
                        <div key={categoryName} className="mb-12 md:mb-16">
                            {/* Category Header */}
                            <div className="flex items-center justify-between mb-6 md:mb-8 px-2">
                                <div>
                                    <h3 className="text-2xl md:text-3xl font-black text-white mb-2">
                                        {categoryName}
                                    </h3>
                                    <div className="w-16 md:w-20 h-1 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full"></div>
                                </div>
                                <Link 
                                    to="/all-shirts" 
                                    className="text-cyan-400 hover:text-cyan-300 transition-colors duration-300 font-medium flex items-center space-x-2 text-sm md:text-base"
                                >
                                    <span>View All</span>
                                    <span>→</span>
                                </Link>
                            </div>

                            {/* Cards Grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                                {categoryCards.map((card) => {
                                    const color = getColorClasses(card.color);
                                    return (
                                        <div key={card.id} className="group relative bg-gray-900 rounded-3xl p-3 md:p-4 border border-white/10 hover:border-cyan-500/30 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl overflow-hidden">
                                            
                                            {/* Background Glow */}
                                            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                            
                                            {/* Animated Border */}
                                            <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-cyan-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                                <div className="absolute inset-[1.5px] rounded-3xl bg-gray-900"></div>
                                            </div>

                                            <div className="relative z-10">
                                                {/* Image Section */}
                                                <div className="relative mb-3 md:mb-4">
                                                    <div className="w-full h-40 md:h-48 bg-gray-800 rounded-2xl overflow-hidden relative group/image">
                                                        <img 
                                                            src={card.image} 
                                                            alt={card.title}
                                                            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                                        />
                                                        {/* Overlay Gradient */}
                                                        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                                        
                                                        {/* Quick View Button */}
                                                        <button 
                                                            onClick={() => openQuickView(card)}
                                                            className="absolute top-2 md:top-3 right-2 md:right-3 bg-white/10 backdrop-blur-sm rounded-full p-2 border border-white/20 hover:border-cyan-500/50 hover:bg-cyan-500/20 transition-all duration-300 opacity-0 group-hover:opacity-100"
                                                        >
                                                            <span className="text-sm">👁️</span>
                                                        </button>
                                                    </div>
                                                    
                                                    {/* Badge */}
                                                    <div className="absolute top-2 md:top-3 left-2 md:left-3">
                                                        <div className={`${color.badge} text-xs px-2 py-1 rounded-full font-bold shadow-lg`}>
                                                            {card.badge}
                                                        </div>
                                                    </div>

                                                    {/* Special Features Icons */}
                                                    <div className="absolute bottom-2 md:bottom-3 left-2 md:left-3 flex space-x-1 md:space-x-2">
                                                        <div className="bg-black/50 backdrop-blur-sm rounded-full p-1 text-xs text-white">
                                                            🔋
                                                        </div>
                                                        <div className="bg-black/50 backdrop-blur-sm rounded-full p-1 text-xs text-white">
                                                            📱
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Content */}
                                                <div className="space-y-2 md:space-y-3">
                                                    {/* Category */}
                                                    <p className={`text-xs font-medium ${color.text} bg-white/5 px-2 py-1 rounded-full border border-white/10 inline-block`}>
                                                        {card.category}
                                                    </p>

                                                    {/* Title */}
                                                    <h3 className="text-base md:text-lg font-black text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-purple-400 group-hover:bg-clip-text transition-all duration-500 line-clamp-2">
                                                        {card.title}
                                                    </h3>

                                                    {/* Price */}
                                                    <div className="flex items-center justify-between">
                                                        <div className="flex items-baseline space-x-2">
                                                            <span className="text-lg md:text-xl font-black text-white">{card.price}</span>
                                                            <span className="text-gray-500 text-sm line-through">{card.oldPrice}</span>
                                                        </div>
                                                        <div className="flex items-center space-x-1 bg-white/5 backdrop-blur-sm rounded-full px-2 py-1 border border-white/10">
                                                            <span className="text-yellow-400 text-xs">⭐</span>
                                                            <span className="text-white text-xs font-medium">{card.rating}</span>
                                                        </div>
                                                    </div>

                                                    {/* Button Group */}
                                                    <div className="flex space-x-2">
                                                        {/* Add to Cart Button */}
                                                        <button 
                                                            onClick={() => addToCart(card)}
                                                            className="flex-1 group/btn bg-gradient-to-r from-cyan-500 to-purple-600 text-white py-2 md:py-3 rounded-2xl font-bold hover:from-cyan-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 relative overflow-hidden"
                                                        >
                                                            <div className="absolute -inset-1 bg-cyan-500 rounded-2xl blur opacity-30 group-hover/btn:opacity-50 transition duration-300"></div>
                                                            <span className="relative flex items-center justify-center space-x-1 md:space-x-2 text-xs md:text-sm">
                                                                <span>Add to Cart</span>
                                                                <span className="transform group-hover/btn:translate-x-1 transition-transform">→</span>
                                                            </span>
                                                        </button>

                                                        {/* View Details Button */}
                                                        <Link to={`/shirt/${card.id}`} className="flex-1">
                                                            <button className="w-full group/details bg-white/10 backdrop-blur-sm border border-white/20 text-white py-2 md:py-3 rounded-2xl font-bold hover:bg-white/20 hover:border-cyan-500/50 transform hover:scale-105 transition-all duration-300">
                                                                <span className="flex items-center justify-center space-x-1 md:space-x-2 text-xs md:text-sm">
                                                                    <span>Details</span>
                                                                    <span className="transform group-hover/details:translate-x-1 transition-transform">→</span>
                                                                </span>
                                                            </button>
                                                        </Link>
                                                    </div>

                                                    {/* Quick Actions */}
                                                    <div className="flex justify-between items-center pt-2">
                                                        <button 
                                                            onClick={() => openWishlistModal(card)}
                                                            className="text-xs text-gray-400 hover:text-pink-400 transition-colors duration-300 flex items-center space-x-1"
                                                        >
                                                            <span>❤️</span>
                                                            <span className="hidden sm:inline">Wishlist</span>
                                                        </button>
                                                        <button 
                                                            onClick={() => openQuickView(card)}
                                                            className="text-xs text-gray-400 hover:text-cyan-400 transition-colors duration-300 flex items-center space-x-1"
                                                        >
                                                            <span>👁️</span>
                                                            <span className="hidden sm:inline">Quick View</span>
                                                        </button>
                                                        <button className="text-xs text-gray-400 hover:text-purple-400 transition-colors duration-300 flex items-center space-x-1">
                                                            <span>🔄</span>
                                                            <span className="hidden sm:inline">Compare</span>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )
                ))}

                {/* No Results Message */}
                {filteredCards.length === 0 && (
                    <div className="text-center py-16">
                        <div className="text-6xl mb-4">🔍</div>
                        <h3 className="text-2xl font-bold text-white mb-2">No products found</h3>
                        <p className="text-gray-400 mb-6">Try selecting a different category</p>
                        <button
                            onClick={() => setActiveCategory('ALL COLLECTIONS')}
                            className="bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-8 py-3 rounded-2xl font-bold hover:from-cyan-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-300"
                        >
                            Show All Products
                        </button>
                    </div>
                )}

                {/* Bottom CTA */}
                <div className="text-center mt-12 md:mt-16">
                    <div className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 backdrop-blur-sm rounded-3xl border border-white/10 p-6 md:p-8 mb-6 md:mb-8">
                        <h3 className="text-2xl md:text-3xl font-black text-white mb-4">
                            READY TO EXPERIENCE THE FUTURE OF FASHION?
                        </h3>
                        <p className="text-gray-400 text-base md:text-lg mb-6">
                            Join thousands of tech enthusiasts who have already upgraded their wardrobe with our smart clothing collection.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center items-center">
                            <Link to="/all-shirts">
                                <button className="group bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-8 md:px-12 py-4 md:py-6 rounded-2xl font-black text-base md:text-lg hover:from-cyan-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 relative overflow-hidden w-full sm:w-auto">
                                    <div className="absolute -inset-1 bg-cyan-500 rounded-2xl blur opacity-30 group-hover:opacity-50 transition duration-300"></div>
                                    <span className="relative flex items-center space-x-2 md:space-x-3 justify-center">
                                        <span>🚀 Explore All Products</span>
                                        <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                                    </span>
                                </button>
                            </Link>
                            
                            <button className="group border-2 border-cyan-500 text-cyan-400 px-6 md:px-8 py-4 md:py-6 rounded-2xl font-black text-base md:text-lg hover:bg-cyan-500 hover:text-white transform hover:scale-105 transition-all duration-300 w-full sm:w-auto">
                                <span className="flex items-center space-x-2 md:space-x-3 justify-center">
                                    <span>⭐ Download Catalog</span>
                                </span>
                            </button>
                        </div>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 text-center">
                        {[
                            { value: "24+", label: "Tech Products", color: "text-cyan-400" },
                            { value: "4.8★", label: "Average Rating", color: "text-purple-400" },
                            { value: "2K+", label: "Happy Customers", color: "text-pink-400" },
                            { value: "24/7", label: "Tech Support", color: "text-green-400" }
                        ].map((stat, index) => (
                            <div key={index} className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
                                <div className={`text-xl md:text-2xl font-black ${stat.color}`}>{stat.value}</div>
                                <div className="text-gray-400 text-xs md:text-sm">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Quick View Modal */}
            {isQuickViewOpen && selectedProduct && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
                    <div 
                        className="bg-gray-900 border border-white/20 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 p-6 md:p-8">
                            {/* Image Section */}
                            <div className="space-y-4">
                                <div className="bg-gray-800 rounded-2xl overflow-hidden">
                                    <img 
                                        src={selectedProduct.image} 
                                        alt={selectedProduct.title}
                                        className="w-full h-64 md:h-80 object-cover"
                                    />
                                </div>
                            </div>

                            {/* Product Info */}
                            <div className="space-y-4 md:space-y-6">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center space-x-3">
                                        <span className={`${getColorClasses(selectedProduct.color).badge} text-xs px-3 py-1 rounded-full font-bold`}>
                                            {selectedProduct.badge}
                                        </span>
                                        <span className="text-cyan-400 text-sm font-medium">{selectedProduct.category}</span>
                                    </div>
                                    <button
                                        onClick={closeQuickView}
                                        className="text-gray-400 hover:text-white transition-colors duration-300"
                                    >
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                    </button>
                                </div>

                                <h2 className="text-2xl md:text-3xl font-black text-white">{selectedProduct.title}</h2>
                                
                                <div className="flex items-center space-x-4">
                                    <div className="flex items-center space-x-1">
                                        {[...Array(5)].map((_, i) => (
                                            <span key={i} className={`text-sm ${i < Math.floor(selectedProduct.rating) ? 'text-yellow-400' : 'text-gray-600'}`}>⭐</span>
                                        ))}
                                    </div>
                                    <span className="text-gray-400 text-sm">{selectedProduct.rating} ({selectedProduct.reviews} reviews)</span>
                                </div>

                                <div className="flex items-baseline space-x-3">
                                    <span className="text-3xl font-black text-white">{selectedProduct.price}</span>
                                    <span className="text-xl text-gray-500 line-through">{selectedProduct.oldPrice}</span>
                                </div>

                                <p className="text-gray-300 leading-relaxed">{selectedProduct.description}</p>

                                <div className="space-y-3">
                                    <h4 className="text-white font-bold">Features:</h4>
                                    <div className="grid grid-cols-1 gap-2">
                                        {selectedProduct.features.slice(0, 3).map((feature, index) => (
                                            <div key={index} className="flex items-center space-x-2 text-cyan-400 text-sm">
                                                <span>✓</span>
                                                <span>{feature}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex space-x-3 pt-4">
                                    <button
                                        onClick={() => addToCart(selectedProduct)}
                                        className="flex-1 bg-gradient-to-r from-cyan-500 to-purple-600 text-white py-3 md:py-4 rounded-2xl font-bold hover:from-cyan-600 hover:to-purple-700 transition-all duration-300"
                                    >
                                        Add to Cart - {selectedProduct.price}
                                    </button>
                                    <Link 
                                        to={`/shirt/${selectedProduct.id}`}
                                        className="px-6 border border-white/10 text-white rounded-2xl hover:border-cyan-500/50 hover:bg-cyan-500/10 transition-all duration-300 flex items-center justify-center"
                                        onClick={closeQuickView}
                                    >
                                        Full Details
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Wishlist Modal */}
            {isWishlistModalOpen && selectedProduct && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
                    <div className="bg-gray-900 border border-white/20 rounded-3xl max-w-md w-full p-6 md:p-8">
                        <div className="text-center">
                            <div className="text-4xl mb-4">❤️</div>
                            <h3 className="text-2xl font-black text-white mb-3">Add to Wishlist</h3>
                            <p className="text-gray-300 mb-6">
                                Add "<span className="text-cyan-400">{selectedProduct.title}</span>" to your wishlist?
                            </p>
                            <div className="flex space-x-3">
                                <button
                                    onClick={addToWishlist}
                                    className="flex-1 bg-gradient-to-r from-pink-500 to-purple-600 text-white py-3 rounded-2xl font-bold hover:from-pink-600 hover:to-purple-700 transition-all duration-300"
                                >
                                    Add to Wishlist
                                </button>
                                <button
                                    onClick={closeWishlistModal}
                                    className="flex-1 border border-white/10 text-white py-3 rounded-2xl hover:border-gray-400 transition-all duration-300"
                                >
                                    Cancel
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </section>
    )
}

export default Card;