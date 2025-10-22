import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const PageShirtdetail = () => {
    const { id } = useParams();
    
    // Product data
    const shirtsData = {
        '1': {
            id: 1,
            title: "AI Smart T-Shirt",
            category: "SMART WEAR",
            price: "$49",
            oldPrice: "$79",
            badge: "AI",
            color: "cyan",
            description: "Advanced AI-optimized fabric with temperature regulation, biometric monitoring, and self-cleaning technology. Perfect for the modern tech enthusiast who values both style and innovation.",
            features: [
                "AI-Optimized Fit",
                "Temperature Regulation", 
                "Biometric Monitoring",
                "Self-Cleaning Fabric",
                "Eco-Friendly Material",
                "30-Day Battery Life"
            ],
            sizes: ["S", "M", "L", "XL", "XXL"],
            colors: [
                { name: "Quantum Black", value: "bg-gray-900" },
                { name: "Neural Blue", value: "bg-blue-600" },
                { name: "Cyber Green", value: "bg-green-600" }
            ],
            images: [
                "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=600&fit=crop&crop=center",
                "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=300&fit=crop&crop=center",
                "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?w=600&h=600&fit=crop&crop=center"
            ],
            rating: 4.8,
            reviews: 124,
            inStock: true,
            delivery: "2-3 days",
            material: "Smart Fabric + AI Tech",
            techSpecs: {
                battery: "Lithium-ion 1000mAh",
                connectivity: "Bluetooth 5.2",
                charging: "Wireless & USB-C",
                compatibility: "iOS & Android",
                warranty: "2 years"
            }
        },
        // ... (other product data remains the same)
        '2': {
            id: 2,
            title: "Quantum Jeans",
            category: "TECH WEAR", 
            price: "$89",
            oldPrice: "$129",
            badge: "NEW",
            color: "purple",
            description: "High-performance denim with integrated smart fibers that adapt to your movement and environment. Built for the active lifestyle with cutting-edge fabric technology.",
            features: [
                "Flex Smart Technology",
                "Moisture Wicking",
                "Stretch-Enhanced Fabric", 
                "Anti-Odor Treatment",
                "Reinforced Stitching",
                "Quick Dry Material"
            ],
            sizes: ["28", "30", "32", "34", "36"],
            colors: [
                { name: "Dark Wash", value: "bg-blue-900" },
                { name: "Black", value: "bg-gray-900" },
                { name: "Light Wash", value: "bg-blue-400" }
            ],
            images: [
                "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&h=600&fit=crop&crop=center",
                "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=300&fit=crop&crop=center",
                "https://images.unsplash.com/photo-1582418702059-97ebafb35d09?w=600&h=600&fit=crop&crop=center"
            ],
            rating: 4.6,
            reviews: 89,
            inStock: true,
            delivery: "1-2 days", 
            material: "Smart Denim + Tech Fiber",
            techSpecs: {
                flexibility: "4-way stretch",
                waterResistance: "Water repellent",
                durability: "50,000+ cycles",
                care: "Machine washable"
            }
        }
    };

    // Get product data
    const shirtData = shirtsData[id] || {
        title: "Product Not Found",
        category: "UNKNOWN",
        price: "$0",
        oldPrice: "$0",
        description: "The requested product could not be found.",
        features: [],
        sizes: [],
        colors: [],
        images: ["https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&h=600&fit=crop&crop=center"],
        badge: "ERROR",
        badgeColor: "red",
        rating: 0,
        reviews: 0,
        inStock: false,
        delivery: "Unknown",
        material: "Unknown"
    };

    const [selectedImage, setSelectedImage] = useState(0);
    const [selectedSize, setSelectedSize] = useState(shirtData.sizes[0] || "");
    const [selectedColor, setSelectedColor] = useState(shirtData.colors[0] || {});
    const [quantity, setQuantity] = useState(1);
    const [isZoomed, setIsZoomed] = useState(false);
    const [activeTab, setActiveTab] = useState('description');
    const [showSizeGuide, setShowSizeGuide] = useState(false);
    const [showTechModal, setShowTechModal] = useState(false);

    const getBadgeColor = (color) => {
        const colors = {
            cyan: "bg-cyan-500 text-gray-900",
            purple: "bg-purple-500 text-white",
            pink: "bg-pink-500 text-white",
            red: "bg-red-500 text-white"
        };
        return colors[color] || colors.cyan;
    };

    const addToCart = () => {
        // Cart functionality would go here
        alert(`Added ${quantity} ${shirtData.title} (${selectedColor.name}, ${selectedSize}) to cart!`);
    };

    const openImageZoom = () => {
        setIsZoomed(true);
        document.body.style.overflow = 'hidden';
    };

    const closeImageZoom = () => {
        setIsZoomed(false);
        document.body.style.overflow = 'unset';
    };

    // Size guide data
    const sizeGuide = {
        tops: {
            title: "Tops Size Guide",
            measurements: [
                { size: "S", chest: "34-36", waist: "28-30" },
                { size: "M", chest: "38-40", waist: "32-34" },
                { size: "L", chest: "42-44", waist: "36-38" },
                { size: "XL", chest: "46-48", waist: "40-42" },
                { size: "XXL", chest: "50-52", waist: "44-46" }
            ]
        },
        bottoms: {
            title: "Bottoms Size Guide", 
            measurements: [
                { size: "28", waist: "28", hip: "38" },
                { size: "30", waist: "30", hip: "40" },
                { size: "32", waist: "32", hip: "42" },
                { size: "34", waist: "34", hip: "44" },
                { size: "36", waist: "36", hip: "46" }
            ]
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
                {/* Breadcrumb */}
                <div className="flex items-center space-x-2 text-sm text-gray-400 mb-6 md:mb-8 flex-wrap">
                    <Link to="/" className="hover:text-cyan-400 transition-colors duration-300">Home</Link>
                    <span>•</span>
                    <Link to="/shirts" className="hover:text-cyan-400 transition-colors duration-300">Products</Link>
                    <span>•</span>
                    <span className="text-cyan-400 truncate">{shirtData.title}</span>
                </div>

                {/* Product ID Display */}
                <div className="text-center mb-6">
                    <div className="inline-flex items-center space-x-2 bg-white/5 backdrop-blur-sm rounded-2xl px-4 py-2 border border-white/10">
                        <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                        <span className="text-sm text-cyan-400">Product ID: {id} • {shirtData.material}</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                    {/* Image Gallery */}
                    <div className="space-y-4">
                        <div 
                            className="bg-gray-800/50 backdrop-blur-sm rounded-3xl border border-white/10 p-4 md:p-6 cursor-zoom-in"
                            onClick={openImageZoom}
                        >
                            <div className="aspect-square rounded-2xl overflow-hidden">
                                <img 
                                    src={shirtData.images[selectedImage]} 
                                    alt={shirtData.title}
                                    className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                                    onError={(e) => {
                                        e.target.src = 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&h=600&fit=crop&crop=center';
                                    }}
                                />
                            </div>
                        </div>
                        <div className="grid grid-cols-3 gap-3 md:gap-4">
                            {shirtData.images.map((image, index) => (
                                <div 
                                    key={index} 
                                    className={`bg-gray-800/30 rounded-xl border p-2 cursor-pointer transition-all duration-300 ${
                                        selectedImage === index ? 'border-cyan-500/50 bg-cyan-500/10' : 'border-white/10 hover:border-cyan-500/30'
                                    }`}
                                    onClick={() => setSelectedImage(index)}
                                >
                                    <img 
                                        src={image} 
                                        alt={`${shirtData.title} view ${index + 1}`}
                                        className="w-full h-20 md:h-24 object-cover rounded-lg"
                                        onError={(e) => {
                                            e.target.src = 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=300&h=300&fit=crop&crop=center';
                                        }}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Product Info */}
                    <div className="space-y-4 md:space-y-6">
                        {/* Badge & Category */}
                        <div className="flex items-center space-x-3 md:space-x-4">
                            <span className={`${getBadgeColor(shirtData.color)} text-xs md:text-sm px-3 py-1 rounded-full font-bold`}>
                                {shirtData.badge}
                            </span>
                            <span className="text-cyan-400 text-xs md:text-sm font-medium bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20">
                                {shirtData.category}
                            </span>
                        </div>

                        {/* Title */}
                        <h1 className="text-2xl md:text-4xl lg:text-5xl font-black text-white">
                            {shirtData.title}
                        </h1>

                        {/* Rating & Reviews */}
                        <div className="flex items-center space-x-3 md:space-x-4 flex-wrap">
                            <div className="flex items-center space-x-1">
                                {[...Array(5)].map((_, i) => (
                                    <span key={i} className={`text-sm md:text-lg ${
                                        i < Math.floor(shirtData.rating) ? 'text-yellow-400' : 'text-gray-600'
                                    }`}>⭐</span>
                                ))}
                            </div>
                            <span className="text-gray-400 text-sm md:text-base">{shirtData.rating} ({shirtData.reviews} reviews)</span>
                            <div className={`flex items-center space-x-2 ${shirtData.inStock ? 'text-green-400' : 'text-red-400'}`}>
                                <div className={`w-2 h-2 rounded-full ${shirtData.inStock ? 'bg-green-400' : 'bg-red-400'} animate-pulse`}></div>
                                <span className="text-xs md:text-sm">{shirtData.inStock ? 'In Stock' : 'Out of Stock'}</span>
                            </div>
                        </div>

                        {/* Price */}
                        <div className="flex items-baseline space-x-3 md:space-x-4 flex-wrap">
                            <span className="text-3xl md:text-4xl font-black text-white">{shirtData.price}</span>
                            <span className="text-xl md:text-2xl text-gray-500 line-through">{shirtData.oldPrice}</span>
                            <span className="bg-green-500 text-white text-xs md:text-sm px-3 py-1 rounded-full font-bold">
                                Save {Math.round((1 - parseInt(shirtData.price.replace('$', '')) / parseInt(shirtData.oldPrice.replace('$', ''))) * 100)}%
                            </span>
                        </div>

                        {/* Description */}
                        <p className="text-gray-300 text-base md:text-lg leading-relaxed">
                            {shirtData.description}
                        </p>

                        {/* Features */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-3">
                            {shirtData.features.map((feature, index) => (
                                <div key={index} className="flex items-center space-x-2 md:space-x-3 text-cyan-400">
                                    <div className="w-2 h-2 bg-cyan-400 rounded-full flex-shrink-0"></div>
                                    <span className="text-sm md:text-base">{feature}</span>
                                </div>
                            ))}
                        </div>

                        {/* Tech Specs Button */}
                        <button 
                            onClick={() => setShowTechModal(true)}
                            className="w-full bg-white/5 backdrop-blur-sm border border-white/10 text-white py-3 rounded-2xl hover:border-cyan-500/50 hover:bg-cyan-500/10 transition-all duration-300 flex items-center justify-center space-x-2"
                        >
                            <span>🔧</span>
                            <span>View Technical Specifications</span>
                        </button>

                        {/* Size Selection */}
                        {shirtData.sizes.length > 0 && (
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <h3 className="text-white font-bold text-lg">Select Size</h3>
                                    <button 
                                        onClick={() => setShowSizeGuide(true)}
                                        className="text-cyan-400 text-sm hover:text-cyan-300 transition-colors duration-300"
                                    >
                                        Size Guide 📏
                                    </button>
                                </div>
                                <div className="flex flex-wrap gap-2 md:gap-3">
                                    {shirtData.sizes.map((size) => (
                                        <button
                                            key={size}
                                            onClick={() => setSelectedSize(size)}
                                            className={`w-10 h-10 md:w-12 md:h-12 backdrop-blur-sm rounded-xl border font-bold transition-all duration-300 text-sm md:text-base ${
                                                selectedSize === size 
                                                ? 'border-cyan-500 bg-cyan-500/20 text-cyan-400' 
                                                : 'border-white/10 bg-white/5 text-white hover:border-cyan-500/50 hover:bg-cyan-500/10'
                                            }`}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Color Selection */}
                        {shirtData.colors.length > 0 && (
                            <div className="space-y-3">
                                <h3 className="text-white font-bold text-lg">Select Color</h3>
                                <div className="flex space-x-3">
                                    {shirtData.colors.map((color, index) => (
                                        <button
                                            key={index}
                                            onClick={() => setSelectedColor(color)}
                                            className={`w-8 h-8 md:w-10 md:h-10 rounded-full ${color.value} border-2 transition-all duration-300 ${
                                                selectedColor.name === color.name 
                                                ? 'border-cyan-400 scale-110' 
                                                : 'border-white/20 hover:border-cyan-400'
                                            }`}
                                            title={color.name}
                                        />
                                    ))}
                                </div>
                                <p className="text-cyan-400 text-sm md:text-base">Selected: {selectedColor.name}</p>
                            </div>
                        )}

                        {/* Quantity Selection */}
                        <div className="space-y-3">
                            <h3 className="text-white font-bold text-lg">Quantity</h3>
                            <div className="flex items-center space-x-4">
                                <button 
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    className="w-10 h-10 bg-white/5 border border-white/10 rounded-xl text-white hover:border-cyan-500/50 transition-all duration-300"
                                >
                                    -
                                </button>
                                <span className="text-white text-lg font-bold w-8 text-center">{quantity}</span>
                                <button 
                                    onClick={() => setQuantity(quantity + 1)}
                                    className="w-10 h-10 bg-white/5 border border-white/10 rounded-xl text-white hover:border-cyan-500/50 transition-all duration-300"
                                >
                                    +
                                </button>
                            </div>
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex space-x-3 md:space-x-4 pt-4">
                            <button 
                                onClick={addToCart}
                                className="flex-1 bg-gradient-to-r from-cyan-500 to-purple-600 text-white py-3 md:py-4 rounded-2xl font-bold hover:from-cyan-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 text-sm md:text-base"
                            >
                                Add to Cart - {shirtData.price}
                            </button>
                            <button className="w-12 h-12 md:w-14 md:h-14 bg-white/5 backdrop-blur-sm border border-white/10 text-white rounded-2xl hover:border-pink-500/50 hover:bg-pink-500/10 transition-all duration-300 flex items-center justify-center">
                                <span className="text-lg md:text-xl">❤️</span>
                            </button>
                        </div>

                        {/* Additional Info */}
                        <div className="grid grid-cols-3 gap-4 md:gap-6 pt-6 border-t border-white/10">
                            <div className="text-center">
                                <div className="text-xl md:text-2xl">🚚</div>
                                <div className="text-white text-xs md:text-sm font-bold">Free Shipping</div>
                                <div className="text-gray-400 text-xs">{shirtData.delivery}</div>
                            </div>
                            <div className="text-center">
                                <div className="text-xl md:text-2xl">↩️</div>
                                <div className="text-white text-xs md:text-sm font-bold">Easy Returns</div>
                                <div className="text-gray-400 text-xs">30 days</div>
                            </div>
                            <div className="text-center">
                                <div className="text-xl md:text-2xl">🔒</div>
                                <div className="text-white text-xs md:text-sm font-bold">Secure Payment</div>
                                <div className="text-gray-400 text-xs">256-bit SSL</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Product Tabs */}
                <div className="mt-12 md:mt-16">
                    <div className="border-b border-white/10">
                        <div className="flex space-x-4 md:space-x-8 overflow-x-auto">
                            {[
                                { id: 'description', label: 'Description' },
                                { id: 'features', label: 'Features' },
                                { id: 'reviews', label: 'Reviews' },
                                { id: 'shipping', label: 'Shipping' }
                            ].map(tab => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`py-3 px-4 border-b-2 transition-all duration-300 whitespace-nowrap text-sm md:text-base ${
                                        activeTab === tab.id 
                                        ? 'border-cyan-500 text-cyan-400' 
                                        : 'border-transparent text-gray-400 hover:text-white'
                                    }`}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="py-6 md:py-8">
                        {activeTab === 'description' && (
                            <div className="text-gray-300 space-y-4">
                                <p>{shirtData.description}</p>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {shirtData.features.map((feature, index) => (
                                        <div key={index} className="flex items-center space-x-3">
                                            <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                                            <span>{feature}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                        {activeTab === 'features' && (
                            <div className="text-gray-300">
                                <h4 className="text-white text-lg font-bold mb-4">Advanced Features</h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {shirtData.features.map((feature, index) => (
                                        <div key={index} className="bg-white/5 p-4 rounded-xl border border-white/10">
                                            <div className="text-cyan-400 font-bold mb-2">{feature}</div>
                                            <div className="text-sm text-gray-400">Advanced technology for enhanced performance</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Back to Home Button */}
                <div className="text-center mt-12 pt-8 border-t border-white/10">
                    <Link 
                        to="/"
                        className="inline-flex items-center space-x-2 md:space-x-3 bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-6 md:px-8 py-3 md:py-4 rounded-2xl font-bold hover:from-cyan-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 text-sm md:text-base"
                    >
                        <span>🏠</span>
                        <span>Back to Home Page</span>
                    </Link>
                </div>
            </div>

            {/* Image Zoom Modal */}
            {isZoomed && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm">
                    <div className="relative max-w-4xl w-full max-h-full">
                        <button
                            onClick={closeImageZoom}
                            className="absolute top-4 right-4 text-white bg-black/50 rounded-full p-2 z-10 hover:bg-black/70 transition-colors duration-300"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                        <img 
                            src={shirtData.images[selectedImage]} 
                            alt={shirtData.title}
                            className="w-full h-auto max-h-[80vh] object-contain rounded-2xl"
                        />
                    </div>
                </div>
            )}

            {/* Size Guide Modal */}
            {showSizeGuide && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
                    <div className="bg-gray-900 border border-white/20 rounded-3xl max-w-2xl w-full max-h-[80vh] overflow-y-auto">
                        <div className="p-6 md:p-8">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-2xl font-black text-white">Size Guide</h3>
                                <button
                                    onClick={() => setShowSizeGuide(false)}
                                    className="text-gray-400 hover:text-white transition-colors duration-300"
                                >
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>
                            
                            <div className="space-y-6">
                                <div className="bg-white/5 rounded-2xl p-4">
                                    <h4 className="text-white font-bold mb-4">{sizeGuide.tops.title}</h4>
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-sm">
                                            <thead>
                                                <tr className="border-b border-white/10">
                                                    <th className="text-left py-2 text-cyan-400">Size</th>
                                                    <th className="text-left py-2 text-cyan-400">Chest (inches)</th>
                                                    <th className="text-left py-2 text-cyan-400">Waist (inches)</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {sizeGuide.tops.measurements.map((item, index) => (
                                                    <tr key={index} className="border-b border-white/5">
                                                        <td className="py-2 text-white">{item.size}</td>
                                                        <td className="py-2 text-gray-300">{item.chest}</td>
                                                        <td className="py-2 text-gray-300">{item.waist}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Tech Specs Modal */}
            {showTechModal && shirtData.techSpecs && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
                    <div className="bg-gray-900 border border-white/20 rounded-3xl max-w-2xl w-full max-h-[80vh] overflow-y-auto">
                        <div className="p-6 md:p-8">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-2xl font-black text-white">Technical Specifications</h3>
                                <button
                                    onClick={() => setShowTechModal(false)}
                                    className="text-gray-400 hover:text-white transition-colors duration-300"
                                >
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>
                            
                            <div className="space-y-4">
                                {Object.entries(shirtData.techSpecs).map(([key, value]) => (
                                    <div key={key} className="flex justify-between items-center py-3 border-b border-white/10">
                                        <span className="text-gray-300 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}:</span>
                                        <span className="text-cyan-400 font-medium">{value}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PageShirtdetail;