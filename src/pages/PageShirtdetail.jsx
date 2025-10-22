import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';

const PageShirtdetail = () => {
    const { id } = useParams();
    
    // ទិន្នន័យពេញលេញពី Card.jsx - ធ្វើបច្ចុប្បន្នភាពរូបភាពតាម Card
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
            material: "Smart Fabric + AI Tech"
        },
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
            material: "Smart Denim + Tech Fiber"
        },
        '3': {
            id: 3,
            title: "Digital Evening Dress",
            category: "FASHION TECH",
            price: "$99", 
            oldPrice: "$149",
            badge: "HOT",
            color: "pink",
            description: "Elegant evening dress with integrated LED fibers that create stunning visual effects. Perfect for special occasions and tech fashion events.",
            features: [
                "Programmable LED Fibers",
                "Wireless Charging",
                "Multiple Color Modes",
                "Luxury Silk Blend", 
                "Custom Fit Algorithm",
                "Smart Temperature Control"
            ],
            sizes: ["XS", "S", "M", "L", "XL"],
            colors: [
                { name: "Midnight Blue", value: "bg-blue-800" },
                { name: "Deep Purple", value: "bg-purple-900" },
                { name: "Emerald Green", value: "bg-green-800" }
            ],
            images: [
                "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&h=600&fit=crop&crop=center",
                "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=300&fit=crop&crop=center",
                "https://images.unsplash.com/photo-1583496661160-fb5886a13d77?w=600&h=600&fit=crop&crop=center"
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
            images: [
                "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=600&h=600&fit=crop&crop=center",
                "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=400&h=300&fit=crop&crop=center",
                "https://images.unsplash.com/photo-1581842473083-8b527dee2552?w=600&h=600&fit=crop&crop=center"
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
            description: "Professional dress shirt with neural network optimized fit and smart fabric that maintains perfect form throughout the day.",
            features: [
                "Neural Network Fit",
                "Wrinkle-Resistant",
                "Moisture Control",
                "Anti-Static Fabric",
                "Professional Finish",
                "All-Day Comfort"
            ],
            sizes: ["S", "M", "L", "XL", "XXL"],
            colors: [
                { name: "Classic White", value: "bg-white border border-gray-300" },
                { name: "Navy Blue", value: "bg-blue-800" },
                { name: "Charcoal Gray", value: "bg-gray-600" }
            ],
            images: [
                "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=600&fit=crop&crop=center",
                "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=300&fit=crop&crop=center"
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
            description: "Advanced tech jacket with AI-powered climate control and integrated smart features for modern urban life.",
            features: [
                "AI Climate Control",
                "Waterproof Smart Fabric",
                "Integrated Heating",
                "Multiple Pockets",
                "Wind Resistant",
                "Smartphone Integration"
            ],
            sizes: ["S", "M", "L", "XL", "XXL"],
            colors: [
                { name: "Tech Black", value: "bg-gray-900" },
                { name: "Urban Gray", value: "bg-gray-500" },
                { name: "Navy Blue", value: "bg-blue-900" }
            ],
            images: [
                "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&h=600&fit=crop&crop=center",
                "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=300&fit=crop&crop=center"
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
            description: "Elegant women's blouse with smart fabric technology that adapts to body temperature and movement.",
            features: [
                "Temperature Adaptive",
                "Breathable Fabric",
                "Elegant Design",
                "Easy Care",
                "Comfort Fit",
                "Office Ready"
            ],
            sizes: ["XS", "S", "M", "L", "XL"],
            colors: [
                { name: "Pearl White", value: "bg-white border border-gray-300" },
                { name: "Blush Pink", value: "bg-pink-200" },
                { name: "Sky Blue", value: "bg-blue-200" }
            ],
            images: [
                "https://images.unsplash.com/photo-1583496661160-fb5886a13d77?w=600&h=600&fit=crop&crop=center",
                "https://images.unsplash.com/photo-1583496661160-fb5886a13d77?w=400&h=300&fit=crop&crop=center"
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
            description: "Casual shorts with quantum-inspired fabric technology for ultimate comfort and performance.",
            features: [
                "Quantum Fabric Tech",
                "Quick Dry Material",
                "Flexible Waistband",
                "Multiple Pockets",
                "Lightweight Design",
                "All-Day Comfort"
            ],
            sizes: ["S", "M", "L", "XL"],
            colors: [
                { name: "Navy Blue", value: "bg-blue-800" },
                { name: "Khaki Green", value: "bg-green-600" },
                { name: "Charcoal Gray", value: "bg-gray-600" }
            ],
            images: [
                "https://images.unsplash.com/photo-1582418702059-97ebafb35d09?w=600&h=600&fit=crop&crop=center",
                "https://images.unsplash.com/photo-1582418702059-97ebafb35d09?w=400&h=300&fit=crop&crop=center"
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
            images: [
                "https://images.unsplash.com/photo-1581842473083-8b527dee2552?w=600&h=600&fit=crop&crop=center",
                "https://images.unsplash.com/photo-1581842473083-8b527dee2552?w=400&h=300&fit=crop&crop=center"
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
            description: "Advanced smart socks with biometric monitoring and comfort technology for active lifestyles.",
            features: [
                "Biometric Monitoring",
                "Moisture Wicking",
                "Odor Control",
                "Compression Fit",
                "Durable Material",
                "Health Tracking"
            ],
            sizes: ["S", "M", "L", "XL"],
            colors: [
                { name: "Tech Black", value: "bg-gray-900" },
                { name: "Athletic Gray", value: "bg-gray-500" },
                { name: "Sport Blue", value: "bg-blue-600" }
            ],
            images: [
                "https://images.unsplash.com/photo-1544966503-7cc5ac882d5b?w=600&h=600&fit=crop&crop=center",
                "https://images.unsplash.com/photo-1544966503-7cc5ac882d5b?w=400&h=300&fit=crop&crop=center"
            ],
            rating: 4.3,
            reviews: 203,
            inStock: true,
            delivery: "1-2 days",
            material: "Smart Fiber + Tech Fabric"
        }
    };

    // យកទិន្នន័យតាម ID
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

    const getBadgeColor = (color) => {
        const colors = {
            cyan: "bg-cyan-500 text-gray-900",
            purple: "bg-purple-500 text-white",
            pink: "bg-pink-500 text-white",
            red: "bg-red-500 text-white"
        };
        return colors[color] || colors.cyan;
    };

    return (
        <div className="min-h-screen bg-gray-900 pt-20">
            {/* Background Elements */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-purple-900/30 to-cyan-900/20"></div>
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]"></div>
            
            {/* Ambient Lights */}
            <div className="absolute top-0 left-0 w-72 h-72 bg-purple-600 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-pulse"></div>
            <div className="absolute bottom-0 right-0 w-72 h-72 bg-cyan-600 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-pulse delay-1000"></div>

            <div className="relative z-10 container mx-auto px-4 py-8">
                {/* Breadcrumb */}
                <div className="flex items-center space-x-2 text-sm text-gray-400 mb-8">
                    <Link to="/" className="hover:text-cyan-400 transition-colors duration-300">Home</Link>
                    <span>•</span>
                    <span className="hover:text-cyan-400 cursor-pointer">{shirtData.category}</span>
                    <span>•</span>
                    <span className="text-cyan-400">{shirtData.title}</span>
                </div>

                {/* Product ID Display */}
                <div className="text-center mb-6">
                    <div className="inline-flex items-center space-x-2 bg-white/5 backdrop-blur-sm rounded-2xl px-4 py-2 border border-white/10">
                        <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                        <span className="text-sm text-cyan-400">Product ID: {id} • {shirtData.material}</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Image Gallery */}
                    <div className="space-y-4">
                        <div className="bg-gray-800/50 backdrop-blur-sm rounded-3xl border border-white/10 p-6">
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
                        <div className="grid grid-cols-3 gap-4">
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
                                        className="w-full h-24 object-cover rounded-lg"
                                        onError={(e) => {
                                            e.target.src = 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=300&h=300&fit=crop&crop=center';
                                        }}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Product Info */}
                    <div className="space-y-6">
                        {/* Badge & Category */}
                        <div className="flex items-center space-x-4">
                            <span className={`${getBadgeColor(shirtData.color)} text-sm px-3 py-1 rounded-full font-bold`}>
                                {shirtData.badge}
                            </span>
                            <span className="text-cyan-400 text-sm font-medium bg-cyan-500/10 px-3 py-1 rounded-full border border-cyan-500/20">
                                {shirtData.category}
                            </span>
                        </div>

                        {/* Title */}
                        <h1 className="text-4xl lg:text-5xl font-black text-white">
                            {shirtData.title}
                        </h1>

                        {/* Rating & Reviews */}
                        <div className="flex items-center space-x-4">
                            <div className="flex items-center space-x-1">
                                {[...Array(5)].map((_, i) => (
                                    <span key={i} className={`text-lg ${
                                        i < Math.floor(shirtData.rating) ? 'text-yellow-400' : 'text-gray-600'
                                    }`}>⭐</span>
                                ))}
                            </div>
                            <span className="text-gray-400">{shirtData.rating} ({shirtData.reviews} reviews)</span>
                            <div className={`flex items-center space-x-2 ${shirtData.inStock ? 'text-green-400' : 'text-red-400'}`}>
                                <div className={`w-2 h-2 rounded-full ${shirtData.inStock ? 'bg-green-400' : 'bg-red-400'} animate-pulse`}></div>
                                <span className="text-sm">{shirtData.inStock ? 'In Stock' : 'Out of Stock'}</span>
                            </div>
                        </div>

                        {/* Price */}
                        <div className="flex items-baseline space-x-4">
                            <span className="text-4xl font-black text-white">{shirtData.price}</span>
                            <span className="text-2xl text-gray-500 line-through">{shirtData.oldPrice}</span>
                            <span className="bg-green-500 text-white text-sm px-3 py-1 rounded-full font-bold">
                                Save {Math.round((1 - parseInt(shirtData.price.replace('$', '')) / parseInt(shirtData.oldPrice.replace('$', ''))) * 100)}%
                            </span>
                        </div>

                        {/* Description */}
                        <p className="text-gray-300 text-lg leading-relaxed">
                            {shirtData.description}
                        </p>

                        {/* Features */}
                        <div className="grid grid-cols-2 gap-3">
                            {shirtData.features.map((feature, index) => (
                                <div key={index} className="flex items-center space-x-3 text-cyan-400">
                                    <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                                    <span className="text-sm">{feature}</span>
                                </div>
                            ))}
                        </div>

                        {/* Size Selection */}
                        {shirtData.sizes.length > 0 && (
                            <div className="space-y-3">
                                <h3 className="text-white font-bold text-lg">Select Size</h3>
                                <div className="flex space-x-3">
                                    {shirtData.sizes.map((size) => (
                                        <button
                                            key={size}
                                            onClick={() => setSelectedSize(size)}
                                            className={`w-12 h-12 backdrop-blur-sm rounded-xl border font-bold transition-all duration-300 ${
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
                                            className={`w-8 h-8 rounded-full ${color.value} border-2 transition-all duration-300 ${
                                                selectedColor.name === color.name 
                                                ? 'border-cyan-400 scale-110' 
                                                : 'border-white/20 hover:border-cyan-400'
                                            }`}
                                            title={color.name}
                                        />
                                    ))}
                                </div>
                                <p className="text-cyan-400 text-sm">Selected: {selectedColor.name}</p>
                            </div>
                        )}

                        {/* CTA Buttons */}
                        <div className="flex space-x-4 pt-6">
                            <button className="flex-1 bg-gradient-to-r from-cyan-500 to-purple-600 text-white py-4 rounded-2xl font-bold hover:from-cyan-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-300">
                                Add to Cart - {shirtData.price}
                            </button>
                            <button className="px-6 bg-white/5 backdrop-blur-sm border border-white/10 text-white rounded-2xl hover:border-pink-500/50 hover:bg-pink-500/10 transition-all duration-300">
                                <span className="text-2xl">❤️</span>
                            </button>
                        </div>

                        {/* Additional Info */}
                        <div className="grid grid-cols-3 gap-6 pt-6 border-t border-white/10">
                            <div className="text-center">
                                <div className="text-2xl">🚚</div>
                                <div className="text-white text-sm font-bold">Free Shipping</div>
                                <div className="text-gray-400 text-xs">{shirtData.delivery}</div>
                            </div>
                            <div className="text-center">
                                <div className="text-2xl">↩️</div>
                                <div className="text-white text-sm font-bold">Easy Returns</div>
                                <div className="text-gray-400 text-xs">30 days</div>
                            </div>
                            <div className="text-center">
                                <div className="text-2xl">🔒</div>
                                <div className="text-white text-sm font-bold">Secure Payment</div>
                                <div className="text-gray-400 text-xs">256-bit SSL</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Back to Home Button */}
                <div className="text-center mt-16 pt-8 border-t border-white/10">
                    <Link 
                        to="/"
                        className="inline-flex items-center space-x-3 bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-8 py-4 rounded-2xl font-bold hover:from-cyan-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-300"
                    >
                        <span>🏠</span>
                        <span>Back to Home Page</span>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default PageShirtdetail;