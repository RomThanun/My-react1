import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const PageTraditional = () => {
    // Filter only traditional items from the cards data
    const traditionalCards = [
        { 
            id: 4, 
            title: "Smart Sampot", 
            category: "TRADITIONAL+", 
            price: "$129", 
            oldPrice: "$199", 
            badge: "AI", 
            color: "cyan",
            image: "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=400&h=300&fit=crop&crop=center",
            description: "Modern interpretation of traditional Cambodian Sampot with smart fabric technology. Combines cultural heritage with cutting-edge innovation.",
            features: [
                "Traditional Pattern AI",
                "Smart Fabric Weaving", 
                "Cultural Design Elements",
                "Modern Comfort Fit",
                "Heritage Color Palette",
                "Digital Pattern Mapping"
            ],
            sizes: ["S", "M", "L", "XL"],
            colors: [
                { name: "Royal Gold", value: "bg-yellow-600" },
                { name: "Ceremonial Red", value: "bg-red-700" },
                { name: "Heritage Blue", value: "bg-blue-700" }
            ],
            rating: 4.7,
            reviews: 67,
            inStock: true,
            delivery: "4-5 days",
            material: "Smart Silk + Traditional Weave",
            fullDescription: "Experience the perfect fusion of traditional Cambodian craftsmanship with modern smart fabric technology. Our Smart Sampot features AI-enhanced traditional patterns that adapt to your style while maintaining authentic cultural elements.",
            culturalSignificance: "The Sampot is a traditional Cambodian garment dating back to the Funan era, symbolizing elegance and cultural pride.",
            techFeatures: [
                "Temperature-regulating fabric",
                "Moisture-wicking technology",
                "AI-pattern optimization",
                "Sustainable smart materials"
            ],
            careInstructions: [
                "Machine wash cold",
                "Do not bleach",
                "Hang to dry",
                "Iron on low heat"
            ]
        },
        { 
            id: 9, 
            title: "Digital Kimono", 
            category: "CULTURAL TECH", 
            price: "$159", 
            oldPrice: "$249", 
            badge: "HOT", 
            color: "pink",
            image: "https://mediamart-vinovatheme.myshopify.com/cdn/shop/products/16_7ddf94ee-ae5c-44ed-8d85-3cb692e082bf.jpg?v=1598340377&width=1024",
            description: "Traditional kimono reimagined with digital fabric technology and smart design elements.",
            features: [
                "Digital Pattern Display",
                "Traditional Craftsmanship",
                "Smart Fabric",
                "Cultural Accuracy",
                "Modern Comfort",
                "Artistic Design"
            ],
            sizes: ["S", "M", "L", "XL"],
            colors: [
                { name: "Cherry Blossom", value: "bg-pink-300" },
                { name: "Deep Indigo", value: "bg-indigo-800" },
                { name: "Forest Green", value: "bg-green-700" }
            ],
            rating: 4.9,
            reviews: 45,
            inStock: true,
            delivery: "5-7 days",
            material: "Digital Silk + Traditional Weave",
            fullDescription: "A modern reinterpretation of the classic Japanese kimono, featuring digital fabric technology that preserves traditional aesthetics while adding contemporary functionality.",
            culturalSignificance: "The kimono represents centuries of Japanese cultural heritage, now enhanced with modern technology for the 21st century.",
            techFeatures: [
                "Digital pattern projection",
                "Smart silk weaving",
                "Cultural motif preservation",
                "Adaptive fit technology"
            ],
            careInstructions: [
                "Dry clean only",
                "Store flat or rolled",
                "Avoid direct sunlight",
                "Professional steaming recommended"
            ]
        }
    ];

    // Add more traditional items
    const additionalTraditionalItems = [
        {
            id: 25,
            title: "Traditional Hol Shirt",
            category: "TRADITIONAL+",
            price: "$89",
            oldPrice: "$139",
            badge: "NEW",
            color: "purple",
            image: "https://images.unsplash.com/photo-1581842473083-8b527dee2552?w=400&h=300&fit=crop&crop=center",
            description: "Modern shirt featuring traditional Cambodian Hol patterns with smart fabric technology.",
            features: [
                "Traditional Hol Patterns",
                "Smart Cotton Blend",
                "Cultural Heritage",
                "Modern Fit",
                "Breathable Fabric",
                "Easy Care"
            ],
            sizes: ["S", "M", "L", "XL", "XXL"],
            colors: [
                { name: "Classic Red", value: "bg-red-600" },
                { name: "Royal Blue", value: "bg-blue-700" },
                { name: "Heritage Gold", value: "bg-yellow-500" }
            ],
            rating: 4.6,
            reviews: 92,
            inStock: true,
            delivery: "3-4 days",
            material: "Smart Cotton + Traditional Print",
            fullDescription: "Contemporary shirt design featuring authentic Cambodian Hol patterns enhanced with smart fabric technology for modern comfort and style.",
            culturalSignificance: "Hol patterns are traditional Cambodian textile designs that carry cultural stories and symbolism.",
            techFeatures: [
                "Smart cotton blend",
                "Temperature regulation",
                "Moisture management",
                "Traditional pattern preservation"
            ],
            careInstructions: [
                "Machine washable",
                "Tumble dry low",
                "Iron medium heat",
                "Do not dry clean"
            ]
        },
        {
            id: 26,
            title: "Smart Krama Collection",
            category: "TRADITIONAL+",
            price: "$39",
            oldPrice: "$59",
            badge: "AI",
            color: "cyan",
            image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=300&fit=crop&crop=center",
            description: "Traditional Cambodian Krama scarves enhanced with smart temperature regulation technology.",
            features: [
                "Temperature Adaptive",
                "Traditional Checkered Pattern",
                "Multi-functional",
                "Lightweight & Breathable",
                "Quick Dry",
                "Cultural Symbol"
            ],
            sizes: ["One Size"],
            colors: [
                { name: "Red/White Classic", value: "bg-gradient-to-r from-red-600 to-white" },
                { name: "Blue/White Modern", value: "bg-gradient-to-r from-blue-800 to-white" },
                { name: "Green/White Eco", value: "bg-gradient-to-r from-green-600 to-white" }
            ],
            rating: 4.8,
            reviews: 156,
            inStock: true,
            delivery: "2-3 days",
            material: "Smart Cotton Blend",
            fullDescription: "The iconic Cambodian Krama scarf reimagined with smart fabric technology, offering temperature regulation while preserving traditional checkered patterns.",
            culturalSignificance: "The Krama is a traditional Cambodian scarf used for various purposes, symbolizing practicality and cultural identity.",
            techFeatures: [
                "Adaptive temperature control",
                "UV protection",
                "Quick-dry technology",
                "Multi-functional design"
            ],
            careInstructions: [
                "Hand wash recommended",
                "Air dry flat",
                "Do not wring",
                "Iron on low if needed"
            ]
        },
        {
            id: 27,
            title: "Digital Phamuong Silk",
            category: "TRADITIONAL+",
            price: "$179",
            oldPrice: "$269",
            badge: "HOT",
            color: "pink",
            image: "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=400&h=300&fit=crop&crop=center",
            description: "Luxurious Phamuong silk with digital patterns and smart fabric technology for modern elegance.",
            features: [
                "Digital Silk Weaving",
                "Traditional Motifs",
                "Smart Temperature Control",
                "Luxury Silk Blend",
                "Cultural Accuracy",
                "Modern Comfort"
            ],
            sizes: ["S", "M", "L", "XL"],
            colors: [
                { name: "Royal Purple", value: "bg-purple-700" },
                { name: "Golden Yellow", value: "bg-yellow-500" },
                { name: "Deep Red", value: "bg-red-800" }
            ],
            rating: 4.9,
            reviews: 78,
            inStock: true,
            delivery: "5-7 days",
            material: "Digital Silk + Traditional Weave",
            fullDescription: "Luxurious Phamuong silk featuring traditional Cambodian motifs enhanced with digital weaving technology and smart fabric properties.",
            culturalSignificance: "Phamuong silk represents the pinnacle of traditional Cambodian textile artistry, now enhanced with modern technology.",
            techFeatures: [
                "Digital pattern weaving",
                "Smart silk technology",
                "Temperature adaptation",
                "Luxury comfort enhancement"
            ],
            careInstructions: [
                "Dry clean only",
                "Store in breathable bags",
                "Avoid moisture",
                "Professional care recommended"
            ]
        },
        {
            id: 28,
            title: "AI Traditional Vest",
            category: "TRADITIONAL+",
            price: "$119",
            oldPrice: "$179",
            badge: "AI",
            color: "purple",
            image: "https://images.unsplash.com/photo-1593030103066-0093718efeb9?w=400&h=300&fit=crop&crop=center",
            description: "Traditional Cambodian vest design enhanced with AI-powered fit and smart fabric technology.",
            features: [
                "AI-Optimized Fit",
                "Traditional Embroidery",
                "Smart Fabric",
                "Cultural Design",
                "Modern Comfort",
                "Professional Look"
            ],
            sizes: ["S", "M", "L", "XL", "XXL"],
            colors: [
                { name: "Charcoal Black", value: "bg-gray-800" },
                { name: "Navy Blue", value: "bg-blue-900" },
                { name: "Burgundy Red", value: "bg-red-800" }
            ],
            rating: 4.7,
            reviews: 63,
            inStock: true,
            delivery: "4-5 days",
            material: "Smart Wool Blend + Traditional Craft",
            fullDescription: "Elegant traditional vest featuring AI-enhanced fit technology and smart fabric that adapts to your body shape and movement.",
            culturalSignificance: "Traditional vests in Cambodian culture represent formal elegance and cultural pride in modern settings.",
            techFeatures: [
                "AI body scanning fit",
                "Smart wool technology",
                "Movement adaptation",
                "Professional appearance maintenance"
            ],
            careInstructions: [
                "Dry clean only",
                "Store on padded hangers",
                "Brush gently after wear",
                "Professional pressing recommended"
            ]
        }
    ];

    // Combine all traditional items
    const allTraditionalItems = [...traditionalCards, ...additionalTraditionalItems];

    const [searchTerm, setSearchTerm] = useState('');
    const [filteredItems, setFilteredItems] = useState(allTraditionalItems);
    const [selectedItem, setSelectedItem] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedColor, setSelectedColor] = useState(null);
    const [selectedSize, setSelectedSize] = useState(null);
    const [quantity, setQuantity] = useState(1);

    useEffect(() => {
        let filtered = allTraditionalItems;

        if (searchTerm) {
            filtered = filtered.filter(item => 
                item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                item.category.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        setFilteredItems(filtered);
    }, [searchTerm]);

    const getBadgeColor = (color) => {
        const colors = {
            cyan: "bg-cyan-500 text-gray-900",
            purple: "bg-purple-500 text-white",
            pink: "bg-pink-500 text-white",
            red: "bg-red-500 text-white"
        };
        return colors[color] || colors.cyan;
    };

    const getColorClasses = (color) => {
        const colors = {
            cyan: {
                badge: "bg-cyan-500 text-gray-900",
                gradient: "from-cyan-500/20 to-cyan-600/20",
                border: "border-cyan-500/30",
                text: "text-cyan-400",
                button: "from-cyan-500 to-blue-500"
            },
            purple: {
                badge: "bg-purple-500 text-white",
                gradient: "from-purple-500/20 to-purple-600/20",
                border: "border-purple-500/30",
                text: "text-purple-400",
                button: "from-purple-500 to-pink-500"
            },
            pink: {
                badge: "bg-pink-500 text-white",
                gradient: "from-pink-500/20 to-pink-600/20",
                border: "border-pink-500/30",
                text: "text-pink-400",
                button: "from-pink-500 to-rose-500"
            }
        };
        return colors[color] || colors.cyan;
    };

    const openModal = (item) => {
        setSelectedItem(item);
        setSelectedColor(item.colors[0]);
        setSelectedSize(item.sizes[0]);
        setQuantity(1);
        setIsModalOpen(true);
        document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setSelectedItem(null);
        document.body.style.overflow = 'auto';
    };

    const handleQuantityChange = (change) => {
        setQuantity(prev => Math.max(1, prev + change));
    };

    const addToCart = () => {
        if (selectedItem) {
            alert(`Added ${quantity} ${selectedItem.title} to cart!`);
            closeModal();
        }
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
                    <div className="inline-flex items-center space-x-2 bg-white/5 backdrop-blur-xl rounded-2xl px-3 md:px-4 py-2 md:py-3 border border-white/10 mb-4 md:mb-6">
                        <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                        <span className="text-xs md:text-sm font-medium text-white">🎎 TRADITIONAL CAMBODIAN WEAR</span>
                    </div>
                    <h1 className="text-3xl md:text-5xl lg:text-6xl font-black text-white mb-4 md:mb-6">
                        KHMER TRADITIONAL
                        <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent block">TECH COLLECTION</span>
                    </h1>
                    <p className="text-base md:text-xl text-gray-400 max-w-2xl mx-auto font-light px-4">
                        Experience the perfect fusion of Cambodian heritage and cutting-edge technology
                    </p>
                </div>

                {/* Search Bar */}
                <div className="bg-gray-800/30 backdrop-blur-sm rounded-2xl md:rounded-3xl border border-white/10 p-4 md:p-6 mb-6 md:mb-8">
                    <div className="relative max-w-2xl mx-auto">
                        <input
                            type="text"
                            placeholder="🔍 Search traditional items..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-gray-900/50 border border-white/10 rounded-2xl px-4 md:px-6 py-3 md:py-4 text-white placeholder-gray-400 focus:border-cyan-500/50 focus:outline-none transition-all duration-300 text-sm md:text-base"
                        />
                    </div>
                    <div className="text-center mt-3 md:mt-4">
                        <span className="text-cyan-400 font-medium text-sm md:text-base">
                            Showing {filteredItems.length} of {allTraditionalItems.length} traditional products
                        </span>
                    </div>
                </div>

                {/* Products Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 mb-8 md:mb-12">
                    {filteredItems.map(item => {
                        const color = getColorClasses(item.color);
                        return (
                            <div key={item.id} className="group relative bg-gray-900 rounded-2xl md:rounded-3xl p-3 md:p-4 border border-white/10 hover:border-cyan-500/30 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl overflow-hidden cursor-pointer" onClick={() => openModal(item)}>
                                
                                {/* Background Glow */}
                                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                
                                {/* Animated Border */}
                                <div className="absolute inset-0 rounded-2xl md:rounded-3xl bg-gradient-to-r from-cyan-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                    <div className="absolute inset-[1.5px] rounded-2xl md:rounded-3xl bg-gray-900"></div>
                                </div>

                                <div className="relative z-10">
                                    {/* Image Section */}
                                    <div className="relative mb-3 md:mb-4">
                                        <div className="w-full h-40 md:h-48 bg-gray-800 rounded-xl md:rounded-2xl overflow-hidden relative group/image">
                                            <img 
                                                src={item.image} 
                                                alt={item.title}
                                                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                            />
                                            {/* Overlay Gradient */}
                                            <div className="absolute inset-0 bg-gradient-to-t from-gray-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                            
                                            {/* Badge */}
                                            <div className="absolute top-2 md:top-3 left-2 md:left-3">
                                                <div className={`${color.badge} text-xs px-2 py-1 rounded-full font-bold shadow-lg`}>
                                                    {item.badge}
                                                </div>
                                            </div>

                                            {/* Quick View Button */}
                                            <button className="absolute top-2 md:top-3 right-2 md:right-3 bg-white/10 backdrop-blur-sm rounded-full p-1 md:p-2 border border-white/20 hover:border-cyan-500/50 hover:bg-cyan-500/20 transition-all duration-300 opacity-0 group-hover:opacity-100">
                                                <span className="text-xs">👁️</span>
                                            </button>
                                        </div>

                                        {/* Special Features Icons */}
                                        <div className="absolute bottom-2 md:bottom-3 left-2 md:left-3 flex space-x-1 md:space-x-2">
                                            <div className="bg-black/50 backdrop-blur-sm rounded-full p-1 text-xs text-white">
                                                🎎
                                            </div>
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
                                            {item.category}
                                        </p>

                                        {/* Title */}
                                        <h3 className="text-base md:text-lg font-black text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-purple-400 group-hover:bg-clip-text transition-all duration-500 line-clamp-2">
                                            {item.title}
                                        </h3>

                                        {/* Description */}
                                        <p className="text-gray-400 text-xs md:text-sm line-clamp-2 leading-relaxed">
                                            {item.description}
                                        </p>

                                        {/* Sizes */}
                                        <div className="flex items-center space-x-2">
                                            <span className="text-xs text-gray-400">Sizes:</span>
                                            <div className="flex space-x-1">
                                                {item.sizes.slice(0, 3).map(size => (
                                                    <span key={size} className="text-xs bg-white/5 text-white px-1.5 py-0.5 rounded border border-white/10">
                                                        {size}
                                                    </span>
                                                ))}
                                                {item.sizes.length > 3 && (
                                                    <span className="text-xs bg-white/5 text-gray-400 px-1.5 py-0.5 rounded border border-white/10">
                                                        +{item.sizes.length - 3}
                                                    </span>
                                                )}
                                            </div>
                                        </div>

                                        {/* Price & Rating */}
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-baseline space-x-2">
                                                <span className="text-lg md:text-xl font-black text-white">{item.price}</span>
                                                <span className="text-gray-500 text-xs md:text-sm line-through">{item.oldPrice}</span>
                                            </div>
                                            <div className="flex items-center space-x-1 bg-white/5 backdrop-blur-sm rounded-full px-2 py-1 border border-white/10">
                                                <span className="text-yellow-400 text-xs">⭐</span>
                                                <span className="text-white text-xs font-medium">{item.rating}</span>
                                            </div>
                                        </div>

                                        {/* Button Group */}
                                        <div className="flex space-x-2">
                                            {/* Add to Cart Button */}
                                            <button className="flex-1 group/btn bg-gradient-to-r from-cyan-500 to-purple-600 text-white py-2 md:py-3 rounded-xl md:rounded-2xl font-bold hover:from-cyan-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 relative overflow-hidden">
                                                <div className="absolute -inset-1 bg-cyan-500 rounded-xl md:rounded-2xl blur opacity-30 group-hover/btn:opacity-50 transition duration-300"></div>
                                                <span className="relative flex items-center justify-center space-x-2 text-xs md:text-sm">
                                                    <span>Add to Cart</span>
                                                    <span className="transform group-hover/btn:translate-x-1 transition-transform">→</span>
                                                </span>
                                            </button>

                                            {/* View Details Button */}
                                            <button onClick={() => openModal(item)} className="flex-1 group/details bg-white/10 backdrop-blur-sm border border-white/20 text-white py-2 md:py-3 rounded-xl md:rounded-2xl font-bold hover:bg-white/20 hover:border-cyan-500/50 transform hover:scale-105 transition-all duration-300">
                                                <span className="flex items-center justify-center space-x-2 text-xs md:text-sm">
                                                    <span>Details</span>
                                                    <span className="transform group-hover/details:translate-x-1 transition-transform">→</span>
                                                </span>
                                            </button>
                                        </div>

                                        {/* Quick Actions */}
                                        <div className="flex justify-between items-center pt-2">
                                            <button className="text-xs text-gray-400 hover:text-cyan-400 transition-colors duration-300 flex items-center space-x-1">
                                                <span>❤️</span>
                                                <span className="hidden xs:inline">Wishlist</span>
                                            </button>
                                            <button className="text-xs text-gray-400 hover:text-purple-400 transition-colors duration-300 flex items-center space-x-1">
                                                <span>👁️</span>
                                                <span className="hidden xs:inline">Quick View</span>
                                            </button>
                                            <button className="text-xs text-gray-400 hover:text-pink-400 transition-colors duration-300 flex items-center space-x-1">
                                                <span>🔄</span>
                                                <span className="hidden xs:inline">Compare</span>
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                {/* Floating Elements */}
                                <div className="absolute -top-1 -right-1 w-2 h-2 bg-cyan-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-ping"></div>
                                <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-purple-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200 animate-ping"></div>
                            </div>
                        );
                    })}
                </div>

                {/* No Results Message */}
                {filteredItems.length === 0 && (
                    <div className="text-center py-12 md:py-16">
                        <div className="text-4xl md:text-6xl mb-4">🎎</div>
                        <h3 className="text-xl md:text-2xl font-bold text-white mb-2">No traditional items found</h3>
                        <p className="text-gray-400 mb-6 text-sm md:text-base">Try adjusting your search terms</p>
                        <button
                            onClick={() => setSearchTerm('')}
                            className="bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-6 md:px-8 py-2 md:py-3 rounded-2xl font-bold hover:from-cyan-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 text-sm md:text-base"
                        >
                            Show All Items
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

            {/* Product Detail Modal */}
            {isModalOpen && selectedItem && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
                    <div className="relative bg-gray-900 rounded-2xl md:rounded-3xl border border-white/20 max-w-4xl w-full max-h-[90vh] overflow-y-auto">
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
                                        src={selectedItem.image} 
                                        alt={selectedItem.title}
                                        className="w-full h-64 md:h-80 object-cover"
                                    />
                                </div>
                                {/* Badge */}
                                <div className="absolute top-3 left-3">
                                    <div className={`${getBadgeColor(selectedItem.color)} text-sm px-3 py-1 rounded-full font-bold shadow-lg`}>
                                        {selectedItem.badge}
                                    </div>
                                </div>
                                {/* Cultural Badge */}
                                <div className="absolute top-3 right-3 bg-yellow-600 text-white text-sm px-3 py-1 rounded-full font-bold shadow-lg">
                                    🎎 Traditional
                                </div>
                            </div>

                            {/* Product Details */}
                            <div className="space-y-4 md:space-y-6">
                                {/* Category */}
                                <p className="text-sm font-medium text-cyan-400 bg-white/5 px-3 py-1 rounded-full border border-white/10 inline-block">
                                    {selectedItem.category}
                                </p>

                                {/* Title */}
                                <h2 className="text-2xl md:text-3xl font-black text-white">
                                    {selectedItem.title}
                                </h2>

                                {/* Rating */}
                                <div className="flex items-center space-x-2">
                                    <div className="flex items-center space-x-1 bg-white/5 backdrop-blur-sm rounded-full px-3 py-1 border border-white/10">
                                        <span className="text-yellow-400">⭐</span>
                                        <span className="text-white font-medium">{selectedItem.rating}</span>
                                        <span className="text-gray-400 text-sm">({selectedItem.reviews} reviews)</span>
                                    </div>
                                </div>

                                {/* Description */}
                                <div>
                                    <h3 className="text-white font-bold text-lg mb-2">Description</h3>
                                    <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                                        {selectedItem.fullDescription}
                                    </p>
                                </div>

                                {/* Cultural Significance */}
                                <div>
                                    <h3 className="text-white font-bold text-lg mb-2">Cultural Significance</h3>
                                    <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                                        {selectedItem.culturalSignificance}
                                    </p>
                                </div>

                                {/* Tech Features */}
                                <div>
                                    <h3 className="text-white font-bold text-lg mb-2">Tech Features</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                        {selectedItem.techFeatures.map((feature, index) => (
                                            <div key={index} className="flex items-center space-x-2">
                                                <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                                                <span className="text-gray-300 text-sm">{feature}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Color Selection */}
                                <div className="space-y-2">
                                    <h4 className="text-white font-bold text-sm md:text-base">Color:</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {selectedItem.colors.map((color, index) => (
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
                                        {selectedItem.sizes.map((size, index) => (
                                            <button
                                                key={index}
                                                onClick={() => setSelectedSize(size)}
                                                className={`px-4 py-2 rounded-xl border transition-all duration-300 text-sm md:text-base ${
                                                    selectedSize === size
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
                                        <span className="text-2xl md:text-3xl font-black text-white">{selectedItem.price}</span>
                                        <span className="text-gray-500 text-lg line-through">{selectedItem.oldPrice}</span>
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
                                        <span>Delivery: {selectedItem.delivery}</span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <span>🧵</span>
                                        <span>Material: {selectedItem.material}</span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <span>🔧</span>
                                        <span>Care: {selectedItem.careInstructions[0]}</span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <span>⭐</span>
                                        <span>{selectedItem.rating} Rating</span>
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

export default PageTraditional;