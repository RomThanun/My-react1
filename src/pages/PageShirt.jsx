import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const PageShirt = () => {
    // All shirt data - ONLY STREET WEAR PRODUCTS
    const shirtsData = {
        '11': {
            id: 11,
            title: "Cyberpunk Hoodie Pro",
            category: "STREET TECH",
            price: "$119",
            oldPrice: "$179",
            description: "Urban cyberpunk-inspired hoodie with integrated LED lighting and smart fabric technology for the modern streetwear enthusiast.",
            features: ["LED Lighting System", "Smart Fabric Technology", "Urban Cyberpunk Design", "Wireless Charging"],
            sizes: ["S", "M", "L", "XL", "XXL"],
            colors: [
                { name: "Neon Black", value: "bg-gray-900", hex: "#111827" },
                { name: "Cyber Purple", value: "bg-purple-600", hex: "#9333ea" },
                { name: "Matrix Green", value: "bg-green-500", hex: "#22c55e" }
            ],
            images: [
                "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&h=600&fit=crop&crop=center"
            ],
            badge: "HOT",
            badgeColor: "purple",
            rating: 4.7,
            reviews: 89,
            inStock: true,
            delivery: "2-3 days",
            material: "Smart Cotton + LED Tech",
            sku: "CHP-011",
            techSpecs: {
                battery: "12 hours LED runtime",
                connectivity: "Bluetooth 5.0",
                charging: "Wireless & USB-C",
                washable: "Machine wash safe"
            }
        },
        '12': {
            id: 12,
            title: "Neo-Jacket LED",
            category: "STREET TECH",
            price: "$199",
            oldPrice: "$299",
            description: "Futuristic LED jacket with programmable lighting patterns and street-ready design for the tech-savvy urban explorer.",
            features: ["Programmable LED Patterns", "Water-Resistant", "Multiple Lighting Modes", "Street Style Design"],
            sizes: ["S", "M", "L", "XL"],
            colors: [
                { name: "Digital Silver", value: "bg-gray-400", hex: "#9ca3af" },
                { name: "Night Blue", value: "bg-blue-800", hex: "#1e40af" }
            ],
            images: [
                "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&h=600&fit=crop&crop=center"
            ],
            badge: "NEW",
            badgeColor: "cyan",
            rating: 4.9,
            reviews: 67,
            inStock: true,
            delivery: "3-4 days",
            material: "Tech Fabric + LED Systems",
            sku: "NJL-012",
            techSpecs: {
                battery: "8 hours LED runtime",
                connectivity: "Bluetooth & App Control",
                lighting: "16.8 million colors",
                waterResistance: "IPX4"
            }
        },
        '15': {
            id: 15,
            title: "AR Gaming Hoodie",
            category: "STREET TECH",
            price: "$139",
            oldPrice: "$199",
            description: "Augmented Reality enabled hoodie designed for gamers with interactive elements and streetwear aesthetics.",
            features: ["AR Integration", "Gaming Aesthetics", "Comfort Fit", "Interactive Elements"],
            sizes: ["S", "M", "L", "XL", "XXL"],
            colors: [
                { name: "Gamer Black", value: "bg-gray-900", hex: "#111827" },
                { name: "Neon Red", value: "bg-red-600", hex: "#dc2626" },
                { name: "Electric Blue", value: "bg-blue-500", hex: "#3b82f6" }
            ],
            images: [
                "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=600&h=600&fit=crop&crop=center"
            ],
            badge: "HOT",
            badgeColor: "cyan",
            rating: 4.8,
            reviews: 134,
            inStock: true,
            delivery: "2-3 days",
            material: "AR-Enhanced Fabric",
            sku: "ARG-015",
            techSpecs: {
                arCompatibility: "iOS & Android",
                appFeatures: "Custom AR filters",
                sensors: "Motion detection",
                updates: "OTA firmware updates"
            }
        },
        '16': {
            id: 16,
            title: "Solar Charging Tee",
            category: "STREET TECH",
            price: "$69",
            oldPrice: "$99",
            description: "Streetwear t-shirt with integrated solar panels for charging your devices on the go. Eco-friendly and tech-forward.",
            features: ["Solar Charging", "Eco-Friendly", "Device Charging", "Urban Style"],
            sizes: ["S", "M", "L", "XL"],
            colors: [
                { name: "Solar Yellow", value: "bg-yellow-400", hex: "#facc15" },
                { name: "Eco Green", value: "bg-green-500", hex: "#22c55e" },
                { name: "Urban Gray", value: "bg-gray-500", hex: "#6b7280" }
            ],
            images: [
                "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?w=600&h=600&fit=crop&crop=center"
            ],
            badge: "AI",
            badgeColor: "pink",
            rating: 4.5,
            reviews: 98,
            inStock: true,
            delivery: "1-2 days",
            material: "Solar Tech Fabric + Organic Cotton",
            sku: "SCT-016",
            techSpecs: {
                solarOutput: "5V/1A max",
                charging: "USB-C output",
                battery: "2000mAh integrated",
                efficiency: "22% solar conversion"
            }
        },
        '21': {
            id: 21,
            title: "NFT Hoodie Collectible",
            category: "STREET TECH",
            price: "$199",
            oldPrice: "$299",
            description: "Limited edition NFT-integrated hoodie that bridges physical fashion with digital ownership and street culture.",
            features: ["NFT Integration", "Limited Edition", "Digital Ownership", "Street Culture Design"],
            sizes: ["S", "M", "L", "XL"],
            colors: [
                { name: "Crypto Black", value: "bg-gray-900", hex: "#111827" },
                { name: "Metaverse Purple", value: "bg-purple-700", hex: "#7e22ce" }
            ],
            images: [
                "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&h=600&fit=crop&crop=center"
            ],
            badge: "HOT",
            badgeColor: "cyan",
            rating: 4.9,
            reviews: 56,
            inStock: true,
            delivery: "3-5 days",
            material: "Premium Cotton + Digital Tech",
            sku: "NFTH-021",
            techSpecs: {
                blockchain: "Ethereum ERC-721",
                nftIncluded: "Yes - unique digital twin",
                verification: "QR code authentication",
                rarity: "Limited to 1000 pieces"
            }
        },
        '24': {
            id: 24,
            title: "Quantum Leather Jacket",
            category: "STREET TECH",
            price: "$279",
            oldPrice: "$399",
            description: "Premium leather jacket with quantum-inspired tech elements and street-ready sophisticated design.",
            features: ["Premium Leather", "Tech Elements", "Sophisticated Street Style", "Durable Construction"],
            sizes: ["S", "M", "L", "XL", "XXL"],
            colors: [
                { name: "Classic Black", value: "bg-gray-900", hex: "#111827" },
                { name: "Brown Leather", value: "bg-amber-900", hex: "#92400e" }
            ],
            images: [
                "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&h=600&fit=crop&crop=center"
            ],
            badge: "HOT",
            badgeColor: "cyan",
            rating: 4.8,
            reviews: 78,
            inStock: true,
            delivery: "4-6 days",
            material: "Genuine Leather + Tech Components",
            sku: "QLJ-024",
            techSpecs: {
                smartPockets: "Wireless charging",
                connectivity: "NFC pairing",
                material: "Full-grain leather",
                techIntegration: "Hidden LED accents"
            }
        }
    };

    // State for filters and search
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedSize, setSelectedSize] = useState('ALL');
    const [priceRange, setPriceRange] = useState('ALL');
    const [sortBy, setSortBy] = useState('name');
    const [filteredShirts, setFilteredShirts] = useState([]);
    const [selectedShirt, setSelectedShirt] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedColor, setSelectedColor] = useState(null);
    const [selectedSizeModal, setSelectedSizeModal] = useState(null);

    // Get all sizes and unique values (only Street Tech category)
    const sizes = ['ALL', ...new Set([].concat(...Object.values(shirtsData).map(shirt => shirt.sizes)))];
    const priceRanges = [
        { value: 'ALL', label: 'All Prices' },
        { value: 'UNDER_100', label: 'Under $100' },
        { value: '100_200', label: '$100 - $200' },
        { value: 'OVER_200', label: 'Over $200' }
    ];

    // Filter shirts based on criteria
    useEffect(() => {
        let filtered = Object.values(shirtsData);

        // Search filter
        if (searchTerm) {
            filtered = filtered.filter(shirt => 
                shirt.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                shirt.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                shirt.features.some(feature => feature.toLowerCase().includes(searchTerm.toLowerCase()))
            );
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
                    case 'UNDER_100': return price < 100;
                    case '100_200': return price >= 100 && price <= 200;
                    case 'OVER_200': return price > 200;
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
    }, [searchTerm, selectedSize, priceRange, sortBy]);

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
        setSelectedSize('ALL');
        setPriceRange('ALL');
        setSortBy('name');
    };

    const openQuickView = (shirt) => {
        setSelectedShirt(shirt);
        setSelectedColor(shirt.colors[0]);
        setSelectedSizeModal(shirt.sizes[0]);
        setIsModalOpen(true);
        document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setSelectedShirt(null);
        setSelectedColor(null);
        setSelectedSizeModal(null);
        document.body.style.overflow = 'unset';
    };

    const addToCart = () => {
        if (selectedShirt && selectedColor && selectedSizeModal) {
            alert(`Added ${selectedShirt.title} (${selectedColor.name}, ${selectedSizeModal}) to cart!`);
            closeModal();
        }
    };

    return (
        <div className="min-h-screen bg-gray-900 pt-16 md:pt-20">
            {/* Background Elements */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-purple-900/30 to-cyan-900/20"></div>
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]"></div>
            
            {/* Ambient Lights */}
            <div className="absolute top-0 left-0 w-48 h-48 md:w-72 md:h-72 bg-purple-600 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-pulse"></div>
            <div className="absolute bottom-0 right-0 w-48 h-48 md:w-72 md:h-72 bg-cyan-600 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-pulse delay-1000"></div>

            <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
                {/* Header */}
                <div className="text-center mb-8 md:mb-12">
                    <div className="inline-flex items-center space-x-2 bg-white/5 backdrop-blur-xl rounded-2xl px-4 py-3 border border-white/10 mb-4 md:mb-6">
                        <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                        <span className="text-sm font-medium text-white">🏙️ URBAN STREET TECH COLLECTION</span>
                    </div>
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-4 md:mb-6">
                        STREET WEAR
                        <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent block mt-2">
                            TECH EDITION
                        </span>
                    </h1>
                    <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto font-light px-4">
                        Discover cutting-edge streetwear with integrated technology, LED systems, and urban-inspired designs
                    </p>
                </div>

                {/* Search and Filter Section */}
                <div className="bg-gray-800/30 backdrop-blur-sm rounded-3xl border border-white/10 p-4 md:p-6 mb-6 md:mb-8">
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-3 md:gap-4">
                        {/* Search Input */}
                        <div className="lg:col-span-2">
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Search streetwear, features, tech..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full bg-gray-900/50 border border-white/10 rounded-2xl px-4 md:px-6 py-3 md:py-4 text-white placeholder-gray-400 focus:border-cyan-500/50 focus:outline-none transition-all duration-300 text-sm md:text-base"
                                />
                                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                                    🔍
                                </div>
                            </div>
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
                                        className={`px-3 py-2 rounded-xl border transition-all duration-300 text-xs md:text-sm ${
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

                        <div className="flex justify-end">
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
                            Showing {filteredShirts.length} of {Object.keys(shirtsData).length} streetwear products
                        </span>
                    </div>
                </div>

                {/* Products Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-8 md:mb-12">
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
                                    <div className="w-full h-40 md:h-48 bg-gray-800 rounded-2xl overflow-hidden relative group/image">
                                        <img 
                                            src={shirt.images[0]} 
                                            alt={shirt.title}
                                            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                        />
                                        {/* Overlay Gradient */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-gray-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                        
                                        {/* Badge */}
                                        <div className="absolute top-2 md:top-3 left-2 md:left-3">
                                            <div className={`${getBadgeColor(shirt.badgeColor)} text-xs px-2 py-1 rounded-full font-bold shadow-lg`}>
                                                {shirt.badge}
                                            </div>
                                        </div>

                                        {/* Quick View Button */}
                                        <button 
                                            onClick={() => openQuickView(shirt)}
                                            className="absolute top-2 md:top-3 right-2 md:right-3 bg-white/10 backdrop-blur-sm rounded-full p-2 border border-white/20 hover:border-cyan-500/50 hover:bg-cyan-500/20 transition-all duration-300 opacity-0 group-hover:opacity-100"
                                        >
                                            <span className="text-sm">👁️</span>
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
                                    <h3 className="text-base md:text-lg font-black text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-purple-400 group-hover:bg-clip-text transition-all duration-500">
                                        {shirt.title}
                                    </h3>

                                    {/* Description */}
                                    <p className="text-gray-400 text-xs md:text-sm line-clamp-2">
                                        {shirt.description}
                                    </p>

                                    {/* Features */}
                                    <div className="flex flex-wrap gap-1">
                                        {shirt.features.slice(0, 2).map((feature, index) => (
                                            <span key={index} className="text-xs bg-white/5 text-cyan-400 px-2 py-1 rounded border border-white/10">
                                                {feature}
                                            </span>
                                        ))}
                                        {shirt.features.length > 2 && (
                                            <span className="text-xs bg-white/5 text-gray-400 px-2 py-1 rounded border border-white/10">
                                                +{shirt.features.length - 2} more
                                            </span>
                                        )}
                                    </div>

                                    {/* Price & Rating */}
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-baseline space-x-2">
                                            <span className="text-lg md:text-xl font-black text-white">{shirt.price}</span>
                                            <span className="text-gray-500 text-sm line-through">{shirt.oldPrice}</span>
                                        </div>
                                        <div className="flex items-center space-x-1 bg-white/5 backdrop-blur-sm rounded-full px-2 py-1 border border-white/10">
                                            <span className="text-yellow-400 text-xs">⭐</span>
                                            <span className="text-white text-xs font-medium">{shirt.rating}</span>
                                        </div>
                                    </div>

                                    {/* CTA Buttons */}
                                    <div className="flex space-x-2">
                                        <Link 
                                            to={`/shirt/${shirt.id}`}
                                            className="flex-1 group/btn bg-gradient-to-r from-cyan-500 to-purple-600 text-white py-2 md:py-3 rounded-2xl font-bold hover:from-cyan-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 relative overflow-hidden block text-center"
                                        >
                                            <div className="absolute -inset-1 bg-cyan-500 rounded-2xl blur opacity-30 group-hover/btn:opacity-50 transition duration-300"></div>
                                            <span className="relative flex items-center justify-center space-x-1 md:space-x-2 text-xs md:text-sm">
                                                <span>View Details</span>
                                                <span className="transform group-hover/btn:translate-x-1 transition-transform">→</span>
                                            </span>
                                        </Link>
                                        <button 
                                            onClick={() => openQuickView(shirt)}
                                            className="px-3 md:px-4 border border-white/10 text-white rounded-2xl hover:border-cyan-500/50 hover:bg-cyan-500/10 transition-all duration-300 text-xs md:text-sm"
                                        >
                                            Quick View
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* No Results Message */}
                {filteredShirts.length === 0 && (
                    <div className="text-center py-12 md:py-16">
                        <div className="text-6xl mb-4">🏙️</div>
                        <h3 className="text-xl md:text-2xl font-bold text-white mb-2">No streetwear products found</h3>
                        <p className="text-gray-400 mb-6 text-sm md:text-base">Try adjusting your search or filters to find urban tech styles</p>
                        <button
                            onClick={clearFilters}
                            className="bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-6 md:px-8 py-3 rounded-2xl font-bold hover:from-cyan-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 text-sm md:text-base"
                        >
                            Clear All Filters
                        </button>
                    </div>
                )}
            </div>

            {/* Quick View Modal */}
            {isModalOpen && selectedShirt && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
                    <div 
                        className="bg-gray-900 border border-white/20 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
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

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 p-6 md:p-8">
                            {/* Image Section */}
                            <div className="space-y-4">
                                <div className="bg-gray-800 rounded-2xl overflow-hidden">
                                    <img 
                                        src={selectedShirt.images[0]} 
                                        alt={selectedShirt.title}
                                        className="w-full h-64 md:h-80 object-cover"
                                    />
                                </div>
                                <div className="flex space-x-2 overflow-x-auto">
                                    {selectedShirt.images.map((image, index) => (
                                        <img 
                                            key={index}
                                            src={image} 
                                            alt={`${selectedShirt.title} ${index + 1}`}
                                            className="w-16 h-16 md:w-20 md:h-20 object-cover rounded-xl border border-white/10 cursor-pointer hover:border-cyan-500/50 transition-all duration-300"
                                        />
                                    ))}
                                </div>
                            </div>

                            {/* Product Info */}
                            <div className="space-y-4 md:space-y-6">
                                <div>
                                    <div className="flex items-center justify-between mb-2">
                                        <div className={`${getBadgeColor(selectedShirt.badgeColor)} text-xs px-3 py-1 rounded-full font-bold`}>
                                            {selectedShirt.badge}
                                        </div>
                                        <div className="flex items-center space-x-1 bg-white/5 backdrop-blur-sm rounded-full px-3 py-1 border border-white/10">
                                            <span className="text-yellow-400 text-sm">⭐</span>
                                            <span className="text-white text-sm font-medium">{selectedShirt.rating} ({selectedShirt.reviews} reviews)</span>
                                        </div>
                                    </div>
                                    <h2 className="text-2xl md:text-3xl font-black text-white mb-2">{selectedShirt.title}</h2>
                                    <p className="text-cyan-400 font-medium">{selectedShirt.category}</p>
                                </div>

                                <div>
                                    <div className="flex items-baseline space-x-3 mb-4">
                                        <span className="text-3xl font-black text-white">{selectedShirt.price}</span>
                                        <span className="text-gray-500 text-lg line-through">{selectedShirt.oldPrice}</span>
                                    </div>
                                    <p className="text-gray-300 leading-relaxed">{selectedShirt.description}</p>
                                </div>

                                {/* Color Selection */}
                                <div>
                                    <h3 className="text-white font-bold mb-3">Color: {selectedColor?.name}</h3>
                                    <div className="flex space-x-3">
                                        {selectedShirt.colors.map(color => (
                                            <button
                                                key={color.name}
                                                onClick={() => setSelectedColor(color)}
                                                className={`w-10 h-10 rounded-full border-2 transition-all duration-300 ${
                                                    selectedColor?.name === color.name 
                                                    ? 'border-cyan-500 scale-110' 
                                                    : 'border-white/20 hover:border-white/40'
                                                }`}
                                            >
                                                <div className={`w-full h-full rounded-full ${color.value}`}></div>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Size Selection */}
                                <div>
                                    <h3 className="text-white font-bold mb-3">Size</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {selectedShirt.sizes.map(size => (
                                            <button
                                                key={size}
                                                onClick={() => setSelectedSizeModal(size)}
                                                className={`px-4 py-2 rounded-xl border transition-all duration-300 ${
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

                                {/* Features */}
                                <div>
                                    <h3 className="text-white font-bold mb-3">Tech Features</h3>
                                    <div className="grid grid-cols-2 gap-2">
                                        {selectedShirt.features.map((feature, index) => (
                                            <div key={index} className="flex items-center space-x-2 text-sm text-cyan-400">
                                                <span>✓</span>
                                                <span>{feature}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Action Buttons */}
                                <div className="flex space-x-3 pt-4">
                                    <button
                                        onClick={addToCart}
                                        className="flex-1 bg-gradient-to-r from-cyan-500 to-purple-600 text-white py-3 md:py-4 rounded-2xl font-bold hover:from-cyan-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-300"
                                    >
                                        Add to Cart - {selectedShirt.price}
                                    </button>
                                    <Link 
                                        to={`/shirt/${selectedShirt.id}`}
                                        className="px-6 border border-white/10 text-white rounded-2xl hover:border-cyan-500/50 hover:bg-cyan-500/10 transition-all duration-300 flex items-center justify-center"
                                    >
                                        Full Details
                                    </Link>
                                </div>

                                {/* Additional Info */}
                                <div className="grid grid-cols-2 gap-4 text-sm text-gray-400 pt-4 border-t border-white/10">
                                    <div>
                                        <span className="block font-medium">Delivery</span>
                                        <span>{selectedShirt.delivery}</span>
                                    </div>
                                    <div>
                                        <span className="block font-medium">Material</span>
                                        <span>{selectedShirt.material}</span>
                                    </div>
                                    <div>
                                        <span className="block font-medium">SKU</span>
                                        <span>{selectedShirt.sku}</span>
                                    </div>
                                    <div>
                                        <span className="block font-medium">In Stock</span>
                                        <span className="text-green-400">✓ Available</span>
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

export default PageShirt;