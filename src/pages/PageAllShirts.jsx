import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const PageAllShirts = () => {
    // All shirts data combining different categories
    const allShirtsData = {
        '1': {
            id: 1,
            title: "AI Smart T-Shirt Pro",
            category: "SMART WEAR",
            price: "$49",
            oldPrice: "$79",
            badge: "AI",
            color: "cyan",
            description: "Advanced AI-optimized fabric with temperature regulation and biometric monitoring.",
            features: ["AI-Optimized Fit", "Temperature Regulation", "Biometric Monitoring"],
            sizes: ["S", "M", "L", "XL", "XXL"],
            colors: [
                { name: "Quantum Black", value: "bg-gray-900" },
                { name: "Neural Blue", value: "bg-blue-600" }
            ],
            images: [
                "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=600&fit=crop&crop=center"
            ],
            rating: 4.8,
            reviews: 124,
            inStock: true,
            delivery: "2-3 days",
            material: "Smart Fabric + AI Tech"
        },
        '2': {
            id: 2,
            title: "Quantum Performance Shirt",
            category: "TECH WEAR",
            price: "$89",
            oldPrice: "$129",
            badge: "NEW",
            color: "purple",
            description: "High-performance shirt with integrated smart fibers for active lifestyle.",
            features: ["Flex Smart Technology", "Moisture Wicking", "Stretch-Enhanced Fabric"],
            sizes: ["S", "M", "L", "XL"],
            colors: [
                { name: "Dark Navy", value: "bg-blue-900" },
                { name: "Tech Black", value: "bg-gray-900" }
            ],
            images: [
                "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=600&fit=crop&crop=center"
            ],
            rating: 4.6,
            reviews: 89,
            inStock: true,
            delivery: "1-2 days",
            material: "Performance Tech Fabric"
        },
        '3': {
            id: 3,
            title: "Digital Evening Dress",
            category: "FASHION TECH",
            price: "$99",
            oldPrice: "$149",
            badge: "HOT",
            color: "pink",
            description: "Elegant evening dress with integrated LED fibers and stunning visual effects.",
            features: ["Programmable LED Fibers", "Wireless Charging", "Multiple Color Modes"],
            sizes: ["XS", "S", "M", "L", "XL"],
            colors: [
                { name: "Midnight Blue", value: "bg-blue-800" },
                { name: "Deep Purple", value: "bg-purple-900" }
            ],
            images: [
                "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=600&fit=crop&crop=center"
            ],
            rating: 4.9,
            reviews: 203,
            inStock: true,
            delivery: "3-4 days",
            material: "LED Silk + Smart Fabric"
        },
        '4': {
            id: 4,
            title: "Smart Sampot",
            category: "TRADITIONAL+",
            price: "$129",
            oldPrice: "$199",
            badge: "AI",
            color: "cyan",
            description: "Modern interpretation of traditional Cambodian Sampot with smart fabric technology.",
            features: ["Traditional Pattern AI", "Smart Fabric Weaving", "Cultural Design"],
            sizes: ["S", "M", "L", "XL"],
            colors: [
                { name: "Royal Gold", value: "bg-yellow-600" },
                { name: "Ceremonial Red", value: "bg-red-700" }
            ],
            images: [
                "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=600&h=600&fit=crop&crop=center"
            ],
            rating: 4.7,
            reviews: 67,
            inStock: true,
            delivery: "4-5 days",
            material: "Smart Silk + Traditional Weave"
        },
        '5': {
            id: 5,
            title: "Neural Dress Shirt",
            category: "FORMAL WEAR",
            price: "$79",
            oldPrice: "$119",
            badge: "NEW",
            color: "purple",
            description: "Professional dress shirt with neural network optimized fit and smart fabric.",
            features: ["Neural Network Fit", "Wrinkle-Resistant", "Moisture Control"],
            sizes: ["S", "M", "L", "XL", "XXL"],
            colors: [
                { name: "Classic White", value: "bg-white border border-gray-300" },
                { name: "Navy Blue", value: "bg-blue-800" }
            ],
            images: [
                "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=600&fit=crop&crop=center"
            ],
            rating: 4.5,
            reviews: 156,
            inStock: true,
            delivery: "2-3 days",
            material: "Smart Cotton + Neural Tech"
        },
        '6': {
            id: 6,
            title: "AI Tech Jacket",
            category: "OUTERWEAR",
            price: "$149",
            oldPrice: "$229",
            badge: "HOT",
            color: "pink",
            description: "Advanced tech jacket with AI-powered climate control and smart features.",
            features: ["AI Climate Control", "Waterproof Smart Fabric", "Integrated Heating"],
            sizes: ["S", "M", "L", "XL", "XXL"],
            colors: [
                { name: "Tech Black", value: "bg-gray-900" },
                { name: "Urban Gray", value: "bg-gray-500" }
            ],
            images: [
                "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&h=600&fit=crop&crop=center"
            ],
            rating: 4.8,
            reviews: 98,
            inStock: true,
            delivery: "3-4 days",
            material: "Tech Fabric + AI Systems"
        },
        '7': {
            id: 7,
            title: "Smart Blouse Pro",
            category: "WOMEN'S TECH",
            price: "$69",
            oldPrice: "$99",
            badge: "AI",
            color: "cyan",
            description: "Elegant women's blouse with smart fabric technology for modern professionals.",
            features: ["Temperature Adaptive", "Breathable Fabric", "Elegant Design"],
            sizes: ["XS", "S", "M", "L", "XL"],
            colors: [
                { name: "Pearl White", value: "bg-white border border-gray-300" },
                { name: "Blush Pink", value: "bg-pink-200" }
            ],
            images: [
                "https://images.unsplash.com/photo-1583496661160-fb5886a13d77?w=600&h=600&fit=crop&crop=center"
            ],
            rating: 4.6,
            reviews: 134,
            inStock: true,
            delivery: "2-3 days",
            material: "Smart Silk + Adaptive Tech"
        },
        '8': {
            id: 8,
            title: "Quantum Shorts",
            category: "CASUAL WEAR",
            price: "$59",
            oldPrice: "$89",
            badge: "NEW",
            color: "purple",
            description: "Casual shorts with quantum-inspired fabric technology for ultimate comfort.",
            features: ["Quantum Fabric Tech", "Quick Dry Material", "Flexible Waistband"],
            sizes: ["S", "M", "L", "XL"],
            colors: [
                { name: "Navy Blue", value: "bg-blue-800" },
                { name: "Khaki Green", value: "bg-green-600" }
            ],
            images: [
                "https://images.unsplash.com/photo-1582418702059-97ebafb35d09?w=600&h=600&fit=crop&crop=center"
            ],
            rating: 4.4,
            reviews: 87,
            inStock: true,
            delivery: "1-2 days",
            material: "Quantum Fabric + Tech Blend"
        },
        '9': {
            id: 9,
            title: "Digital Kimono",
            category: "CULTURAL TECH",
            price: "$159",
            oldPrice: "$249",
            badge: "HOT",
            color: "pink",
            description: "Traditional kimono reimagined with digital fabric technology and smart design.",
            features: ["Digital Pattern Display", "Traditional Craftsmanship", "Smart Fabric"],
            sizes: ["S", "M", "L", "XL"],
            colors: [
                { name: "Cherry Blossom", value: "bg-pink-300" },
                { name: "Deep Indigo", value: "bg-indigo-800" }
            ],
            images: [
                "https://images.unsplash.com/photo-1581842473083-8b527dee2552?w=600&h=600&fit=crop&crop=center"
            ],
            rating: 4.9,
            reviews: 45,
            inStock: true,
            delivery: "5-7 days",
            material: "Digital Silk + Traditional Weave"
        },
        '10': {
            id: 10,
            title: "Smart Tech Socks",
            category: "FOOTWEAR TECH",
            price: "$29",
            oldPrice: "$49",
            badge: "AI",
            color: "cyan",
            description: "Advanced smart socks with biometric monitoring and comfort technology.",
            features: ["Biometric Monitoring", "Moisture Wicking", "Odor Control"],
            sizes: ["S", "M", "L", "XL"],
            colors: [
                { name: "Tech Black", value: "bg-gray-900" },
                { name: "Athletic Gray", value: "bg-gray-500" }
            ],
            images: [
                "https://images.unsplash.com/photo-1544966503-7cc5ac882d5b?w=600&h=600&fit=crop&crop=center"
            ],
            rating: 4.3,
            reviews: 203,
            inStock: true,
            delivery: "1-2 days",
            material: "Smart Fiber + Tech Fabric"
        }
    };

    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('ALL');
    const [selectedSize, setSelectedSize] = useState('ALL');
    const [priceRange, setPriceRange] = useState('ALL');
    const [sortBy, setSortBy] = useState('name');
    const [filteredShirts, setFilteredShirts] = useState([]);
    const [selectedShirt, setSelectedShirt] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedColor, setSelectedColor] = useState(null);
    const [selectedSizeModal, setSelectedSizeModal] = useState(null);
    const [quantity, setQuantity] = useState(1);

    // Get all categories, sizes, and unique values
    const categories = ['ALL', ...new Set(Object.values(allShirtsData).map(shirt => shirt.category))];
    const sizes = ['ALL', ...new Set([].concat(...Object.values(allShirtsData).map(shirt => shirt.sizes)))];
    const priceRanges = [
        { value: 'ALL', label: 'All Prices' },
        { value: 'UNDER_50', label: 'Under $50' },
        { value: '50_100', label: '$50 - $100' },
        { value: 'OVER_100', label: 'Over $100' }
    ];

    // Filter shirts based on criteria
    useEffect(() => {
        let filtered = Object.values(allShirtsData);

        // Search filter
        if (searchTerm) {
            filtered = filtered.filter(shirt => 
                shirt.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                shirt.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
                shirt.description.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        // Category filter
        if (selectedCategory !== 'ALL') {
            filtered = filtered.filter(shirt => shirt.category === selectedCategory);
        }

        // Size filter
        if (selectedSize !== 'ALL') {
            filtered = filtered.filter(shirt => shirt.sizes.includes(selectedSize));
        }

        // Price range filter
        if (priceRange !== 'ALL') {
            filtered = filtered.filter(shirt => {
                const price = parseInt(shirt.price.replace('$', ''));
                switch (priceRange) {
                    case 'UNDER_50': return price < 50;
                    case '50_100': return price >= 50 && price <= 100;
                    case 'OVER_100': return price > 100;
                    default: return true;
                }
            });
        }

        // Sort filtered results
        filtered.sort((a, b) => {
            switch (sortBy) {
                case 'price-low':
                    return parseInt(a.price.replace('$', '')) - parseInt(b.price.replace('$', ''));
                case 'price-high':
                    return parseInt(b.price.replace('$', '')) - parseInt(a.price.replace('$', ''));
                case 'rating':
                    return b.rating - a.rating;
                case 'name':
                default:
                    return a.title.localeCompare(b.title);
            }
        });

        setFilteredShirts(filtered);
    }, [searchTerm, selectedCategory, selectedSize, priceRange, sortBy]);

    const getBadgeColor = (color) => {
        const colors = {
            cyan: "bg-cyan-500 text-gray-900",
            purple: "bg-purple-500 text-white",
            pink: "bg-pink-500 text-white",
            red: "bg-red-500 text-white"
        };
        return colors[color] || colors.cyan;
    };

    const clearFilters = () => {
        setSearchTerm('');
        setSelectedCategory('ALL');
        setSelectedSize('ALL');
        setPriceRange('ALL');
        setSortBy('name');
    };

    const openModal = (shirt) => {
        setSelectedShirt(shirt);
        setSelectedColor(shirt.colors[0]);
        setSelectedSizeModal(shirt.sizes[0]);
        setQuantity(1);
        setIsModalOpen(true);
        document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setSelectedShirt(null);
        document.body.style.overflow = 'auto';
    };

    const handleQuantityChange = (change) => {
        setQuantity(prev => Math.max(1, prev + change));
    };

    const addToCart = () => {
        // Add to cart logic here
        alert(`Added ${quantity} ${selectedShirt.title} to cart!`);
        closeModal();
    };

    // Close modal on escape key
    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape') closeModal();
        };
        window.addEventListener('keydown', handleEscape);
        return () => window.removeEventListener('keydown', handleEscape);
    }, []);

    return (
        <div className="min-h-screen bg-gray-900 pt-20">
            {/* Background Elements */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-purple-900/30 to-cyan-900/20"></div>
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]"></div>
            
            {/* Ambient Lights */}
            <div className="absolute top-0 left-0 w-72 h-72 bg-purple-600 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-pulse"></div>
            <div className="absolute bottom-0 right-0 w-72 h-72 bg-cyan-600 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-pulse delay-1000"></div>

            <div className="relative z-10 container mx-auto px-4 py-8">
                {/* Header */}
                <div className="text-center mb-8 md:mb-12">
                    <div className="inline-flex items-center space-x-2 bg-white/5 backdrop-blur-xl rounded-2xl px-4 py-3 border border-white/10 mb-4 md:mb-6">
                        <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                        <span className="text-sm font-medium text-white">🚀 COMPLETE COLLECTION</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-4 md:mb-6">
                        ALL PRODUCTS
                        <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent block">COLLECTION</span>
                    </h1>
                    <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto font-light px-4">
                        Browse our complete collection of smart fashion and tech wear
                    </p>
                </div>

                {/* Search and Filter Section */}
                <div className="bg-gray-800/30 backdrop-blur-sm rounded-3xl border border-white/10 p-4 md:p-6 mb-6 md:mb-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3 md:gap-4">
                        {/* Search Input */}
                        <div className="md:col-span-2">
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Search all products..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full bg-gray-900/50 border border-white/10 rounded-2xl px-4 md:px-6 py-3 md:py-4 text-white placeholder-gray-400 focus:border-cyan-500/50 focus:outline-none transition-all duration-300 text-sm md:text-base"
                                />
                                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                                    🔍
                                </div>
                            </div>
                        </div>

                        {/* Category Filter */}
                        <div>
                            <select
                                value={selectedCategory}
                                onChange={(e) => setSelectedCategory(e.target.value)}
                                className="w-full bg-gray-900/50 border border-white/10 rounded-2xl px-3 md:px-4 py-3 md:py-4 text-white focus:border-cyan-500/50 focus:outline-none transition-all duration-300 text-sm md:text-base"
                            >
                                {categories.map(category => (
                                    <option key={category} value={category}>
                                        {category === 'ALL' ? 'All Categories' : category}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Size Filter */}
                        <div>
                            <select
                                value={selectedSize}
                                onChange={(e) => setSelectedSize(e.target.value)}
                                className="w-full bg-gray-900/50 border border-white/10 rounded-2xl px-3 md:px-4 py-3 md:py-4 text-white focus:border-cyan-500/50 focus:outline-none transition-all duration-300 text-sm md:text-base"
                            >
                                {sizes.map(size => (
                                    <option key={size} value={size}>
                                        {size === 'ALL' ? 'All Sizes' : size}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Sort By */}
                        <div>
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="w-full bg-gray-900/50 border border-white/10 rounded-2xl px-3 md:px-4 py-3 md:py-4 text-white focus:border-cyan-500/50 focus:outline-none transition-all duration-300 text-sm md:text-base"
                            >
                                <option value="name">Sort by Name</option>
                                <option value="price-low">Price: Low to High</option>
                                <option value="price-high">Price: High to Low</option>
                                <option value="rating">Highest Rated</option>
                            </select>
                        </div>
                    </div>

                    {/* Price Range and Clear Filters */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
                        <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
                            <span className="text-white font-medium text-sm md:text-base">Price Range:</span>
                            <div className="flex flex-wrap gap-2">
                                {priceRanges.map(range => (
                                    <button
                                        key={range.value}
                                        onClick={() => setPriceRange(range.value)}
                                        className={`px-3 py-2 rounded-xl border transition-all duration-300 text-sm ${
                                            priceRange === range.value
                                            ? 'border-cyan-500 bg-cyan-500/20 text-cyan-400'
                                            : 'border-white/10 bg-white/5 text-white hover:border-cyan-500/50'
                                        }`}
                                    >
                                        {range.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="flex justify-start lg:justify-end">
                            <button
                                onClick={clearFilters}
                                className="px-4 md:px-6 py-2 border border-white/10 text-white rounded-2xl hover:border-red-500/50 hover:bg-red-500/10 transition-all duration-300 text-sm md:text-base"
                            >
                                Clear Filters
                            </button>
                        </div>
                    </div>

                    {/* Results Count */}
                    <div className="mt-4 text-center">
                        <span className="text-cyan-400 font-medium text-sm md:text-base">
                            Showing {filteredShirts.length} of {Object.keys(allShirtsData).length} products
                        </span>
                    </div>
                </div>

                {/* Products Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 mb-8 md:mb-12">
                    {filteredShirts.map(shirt => (
                        <div key={shirt.id} className="group relative bg-gray-900 rounded-3xl p-3 md:p-4 border border-white/10 hover:border-cyan-500/30 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl overflow-hidden">
                            
                            {/* Background Glow */}
                            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            
                            {/* Animated Border */}
                            <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-cyan-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                <div className="absolute inset-[1.5px] rounded-3xl bg-gray-900"></div>
                            </div>

                            <div className="relative z-10">
                                {/* Image Section */}
                                <div className="relative mb-3 md:mb-4">
                                    <div className="w-full h-40 md:h-48 bg-gray-800 rounded-2xl overflow-hidden relative group/image cursor-pointer" onClick={() => openModal(shirt)}>
                                        <img 
                                            src={shirt.images[0]} 
                                            alt={shirt.title}
                                            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                        />
                                        {/* Overlay Gradient */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                        
                                        {/* Badge */}
                                        <div className="absolute top-2 md:top-3 left-2 md:left-3">
                                            <div className={`${getBadgeColor(shirt.color)} text-xs px-2 py-1 rounded-full font-bold shadow-lg`}>
                                                {shirt.badge}
                                            </div>
                                        </div>

                                        {/* Quick View Button */}
                                        <button className="absolute top-2 md:top-3 right-2 md:right-3 bg-white/10 backdrop-blur-sm rounded-full p-1 md:p-2 border border-white/20 hover:border-cyan-500/50 hover:bg-cyan-500/20 transition-all duration-300 opacity-0 group-hover:opacity-100">
                                            <span className="text-xs">👁️</span>
                                        </button>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="space-y-2 md:space-y-3">
                                    {/* Category */}
                                    <p className="text-xs font-medium text-cyan-400 bg-white/5 px-2 py-1 rounded-full border border-white/10 inline-block">
                                        {shirt.category}
                                    </p>

                                    {/* Title */}
                                    <h3 className="text-base md:text-lg font-black text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-purple-400 group-hover:bg-clip-text transition-all duration-500 line-clamp-2">
                                        {shirt.title}
                                    </h3>

                                    {/* Description */}
                                    <p className="text-gray-400 text-xs md:text-sm line-clamp-2">
                                        {shirt.description}
                                    </p>

                                    {/* Sizes */}
                                    <div className="flex items-center space-x-2">
                                        <span className="text-xs text-gray-400">Sizes:</span>
                                        <div className="flex space-x-1">
                                            {shirt.sizes.slice(0, 3).map(size => (
                                                <span key={size} className="text-xs bg-white/5 text-white px-1.5 py-0.5 rounded border border-white/10">
                                                    {size}
                                                </span>
                                            ))}
                                            {shirt.sizes.length > 3 && (
                                                <span className="text-xs bg-white/5 text-gray-400 px-1.5 py-0.5 rounded border border-white/10">
                                                    +{shirt.sizes.length - 3}
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    {/* Price & Rating */}
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-baseline space-x-2">
                                            <span className="text-lg md:text-xl font-black text-white">{shirt.price}</span>
                                            <span className="text-gray-500 text-xs md:text-sm line-through">{shirt.oldPrice}</span>
                                        </div>
                                        <div className="flex items-center space-x-1 bg-white/5 backdrop-blur-sm rounded-full px-2 py-1 border border-white/10">
                                            <span className="text-yellow-400 text-xs">⭐</span>
                                            <span className="text-white text-xs font-medium">{shirt.rating}</span>
                                        </div>
                                    </div>

                                    {/* CTA Button */}
                                    <button 
                                        onClick={() => openModal(shirt)}
                                        className="group/btn w-full bg-gradient-to-r from-cyan-500 to-purple-600 text-white py-2 md:py-3 rounded-2xl font-bold hover:from-cyan-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 relative overflow-hidden"
                                    >
                                        <div className="absolute -inset-1 bg-cyan-500 rounded-2xl blur opacity-30 group-hover/btn:opacity-50 transition duration-300"></div>
                                        <span className="relative flex items-center justify-center space-x-2 text-xs md:text-sm">
                                            <span>Quick View</span>
                                            <span className="transform group-hover/btn:translate-x-1 transition-transform">→</span>
                                        </span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* No Results Message */}
                {filteredShirts.length === 0 && (
                    <div className="text-center py-12 md:py-16">
                        <div className="text-4xl md:text-6xl mb-4">😔</div>
                        <h3 className="text-xl md:text-2xl font-bold text-white mb-2">No products found</h3>
                        <p className="text-gray-400 mb-6 text-sm md:text-base">Try adjusting your search or filters</p>
                        <button
                            onClick={clearFilters}
                            className="bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-6 md:px-8 py-2 md:py-3 rounded-2xl font-bold hover:from-cyan-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 text-sm md:text-base"
                        >
                            Clear All Filters
                        </button>
                    </div>
                )}

                {/* Back to Home Button */}
                <div className="text-center mt-8 md:mt-16 pt-6 md:pt-8 border-t border-white/10">
                    <Link 
                        to="/"
                        className="inline-flex items-center space-x-2 md:space-x-3 bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-6 md:px-8 py-3 md:py-4 rounded-2xl font-bold hover:from-cyan-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 text-sm md:text-base"
                    >
                        <span>🏠</span>
                        <span>Back to Home Page</span>
                    </Link>
                </div>
            </div>

            {/* Product Modal */}
            {isModalOpen && selectedShirt && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
                    <div className="relative bg-gray-900 rounded-3xl border border-white/20 max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                        {/* Close Button */}
                        <button
                            onClick={closeModal}
                            className="absolute top-4 right-4 z-20 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full p-2 transition-all duration-300"
                        >
                            <span className="text-white text-lg">✕</span>
                        </button>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 p-4 md:p-6">
                            {/* Image Section */}
                            <div className="relative">
                                <div className="bg-gray-800 rounded-2xl overflow-hidden">
                                    <img 
                                        src={selectedShirt.images[0]} 
                                        alt={selectedShirt.title}
                                        className="w-full h-64 md:h-80 object-cover"
                                    />
                                </div>
                                {/* Badge */}
                                <div className="absolute top-3 left-3">
                                    <div className={`${getBadgeColor(selectedShirt.color)} text-sm px-3 py-1 rounded-full font-bold shadow-lg`}>
                                        {selectedShirt.badge}
                                    </div>
                                </div>
                            </div>

                            {/* Product Details */}
                            <div className="space-y-4 md:space-y-6">
                                {/* Category */}
                                <p className="text-sm font-medium text-cyan-400 bg-white/5 px-3 py-1 rounded-full border border-white/10 inline-block">
                                    {selectedShirt.category}
                                </p>

                                {/* Title */}
                                <h2 className="text-2xl md:text-3xl font-black text-white">
                                    {selectedShirt.title}
                                </h2>

                                {/* Rating */}
                                <div className="flex items-center space-x-2">
                                    <div className="flex items-center space-x-1 bg-white/5 backdrop-blur-sm rounded-full px-3 py-1 border border-white/10">
                                        <span className="text-yellow-400">⭐</span>
                                        <span className="text-white font-medium">{selectedShirt.rating}</span>
                                        <span className="text-gray-400 text-sm">({selectedShirt.reviews} reviews)</span>
                                    </div>
                                </div>

                                {/* Description */}
                                <p className="text-gray-300 text-sm md:text-base">
                                    {selectedShirt.description}
                                </p>

                                {/* Features */}
                                <div className="space-y-2">
                                    <h4 className="text-white font-bold text-sm md:text-base">Features:</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {selectedShirt.features.map((feature, index) => (
                                            <span key={index} className="bg-cyan-500/20 text-cyan-400 px-3 py-1 rounded-full text-xs md:text-sm border border-cyan-500/30">
                                                {feature}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* Color Selection */}
                                <div className="space-y-2">
                                    <h4 className="text-white font-bold text-sm md:text-base">Color:</h4>
                                    <div className="flex space-x-3">
                                        {selectedShirt.colors.map((color, index) => (
                                            <button
                                                key={index}
                                                onClick={() => setSelectedColor(color)}
                                                className={`flex items-center space-x-2 px-3 py-2 rounded-xl border transition-all duration-300 ${
                                                    selectedColor?.name === color.name
                                                    ? 'border-cyan-500 bg-cyan-500/20'
                                                    : 'border-white/10 bg-white/5 hover:border-cyan-500/50'
                                                }`}
                                            >
                                                <div className={`w-6 h-6 rounded-full ${color.value} border border-white/20`}></div>
                                                <span className="text-white text-sm">{color.name}</span>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Size Selection */}
                                <div className="space-y-2">
                                    <h4 className="text-white font-bold text-sm md:text-base">Size:</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {selectedShirt.sizes.map((size, index) => (
                                            <button
                                                key={index}
                                                onClick={() => setSelectedSizeModal(size)}
                                                className={`px-4 py-2 rounded-xl border transition-all duration-300 text-sm md:text-base ${
                                                    selectedSizeModal === size
                                                    ? 'border-cyan-500 bg-cyan-500/20 text-cyan-400'
                                                    : 'border-white/10 bg-white/5 text-white hover:border-cyan-500/50'
                                                }`}
                                            >
                                                {size}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Quantity */}
                                <div className="space-y-2">
                                    <h4 className="text-white font-bold text-sm md:text-base">Quantity:</h4>
                                    <div className="flex items-center space-x-4">
                                        <button
                                            onClick={() => handleQuantityChange(-1)}
                                            className="w-10 h-10 rounded-xl border border-white/10 bg-white/5 text-white hover:border-cyan-500/50 transition-all duration-300"
                                        >
                                            -
                                        </button>
                                        <span className="text-white font-bold text-lg w-8 text-center">{quantity}</span>
                                        <button
                                            onClick={() => handleQuantityChange(1)}
                                            className="w-10 h-10 rounded-xl border border-white/10 bg-white/5 text-white hover:border-cyan-500/50 transition-all duration-300"
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>

                                {/* Price & Add to Cart */}
                                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                                    <div className="flex items-baseline space-x-3">
                                        <span className="text-2xl md:text-3xl font-black text-white">{selectedShirt.price}</span>
                                        <span className="text-gray-500 text-lg line-through">{selectedShirt.oldPrice}</span>
                                    </div>
                                    <button
                                        onClick={addToCart}
                                        className="bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-6 md:px-8 py-3 rounded-2xl font-bold hover:from-cyan-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 text-sm md:text-base"
                                    >
                                        Add to Cart
                                    </button>
                                </div>

                                {/* Additional Info */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-gray-400">
                                    <div className="flex items-center space-x-2">
                                        <span>📦</span>
                                        <span>Delivery: {selectedShirt.delivery}</span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <span>🧵</span>
                                        <span>Material: {selectedShirt.material}</span>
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

export default PageAllShirts;