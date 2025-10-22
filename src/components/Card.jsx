import React from 'react';
import { Link } from 'react-router-dom';

const Card = () => {
    const cards = [
        { 
            id: 1, 
            title: "AI Smart T-Shirt", 
            category: "SMART WEAR", 
            price: "$49", 
            oldPrice: "$79", 
            badge: "AI", 
            color: "cyan",
            image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=300&fit=crop&crop=center"
        },
        { 
            id: 2, 
            title: "Quantum Jeans", 
            category: "TECH WEAR", 
            price: "$89", 
            oldPrice: "$129", 
            badge: "NEW", 
            color: "purple",
            image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=300&fit=crop&crop=center"
        },
        { 
            id: 3, 
            title: "Digital Evening Dress", 
            category: "FASHION TECH", 
            price: "$99", 
            oldPrice: "$149", 
            badge: "HOT", 
            color: "pink",
            image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=300&fit=crop&crop=center"
        },
        { 
            id: 4, 
            title: "Smart Sampot", 
            category: "TRADITIONAL+", 
            price: "$129", 
            oldPrice: "$199", 
            badge: "AI", 
            color: "cyan",
            image: "https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=400&h=300&fit=crop&crop=center"
        },
        { 
            id: 5, 
            title: "Neural Dress Shirt", 
            category: "FORMAL WEAR", 
            price: "$79", 
            oldPrice: "$119", 
            badge: "NEW", 
            color: "purple",
            image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=300&fit=crop&crop=center"
        },
        { 
            id: 6, 
            title: "AI Tech Jacket", 
            category: "OUTERWEAR", 
            price: "$149", 
            oldPrice: "$229", 
            badge: "HOT", 
            color: "pink",
            image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=300&fit=crop&crop=center"
        },
        { 
            id: 7, 
            title: "Smart Blouse Pro", 
            category: "WOMEN'S TECH", 
            price: "$69", 
            oldPrice: "$99", 
            badge: "AI", 
            color: "cyan",
            image: "https://mediamart-vinovatheme.myshopify.com/cdn/shop/products/8_68f787cb-5ac0-4024-9ad0-c9c53a957e5b.jpg?v=1598340377&width=1120"
        },
        { 
            id: 8, 
            title: "Quantum Shorts", 
            category: "CASUAL WEAR", 
            price: "$59", 
            oldPrice: "$89", 
            badge: "NEW", 
            color: "purple",
            image: "https://images.unsplash.com/photo-1582418702059-97ebafb35d09?w=400&h=300&fit=crop&crop=center"
        },
        { 
            id: 9, 
            title: "Digital Kimono", 
            category: "CULTURAL TECH", 
            price: "$159", 
            oldPrice: "$249", 
            badge: "HOT", 
            color: "pink",
            image: "https://mediamart-vinovatheme.myshopify.com/cdn/shop/products/16_7ddf94ee-ae5c-44ed-8d85-3cb692e082bf.jpg?v=1598340377&width=1024"
        },
        { 
            id: 10, 
            title: "Smart Tech Socks", 
            category: "FOOTWEAR TECH", 
            price: "$29", 
            oldPrice: "$49", 
            badge: "AI", 
            color: "cyan",
            image: "https://mediamart-vinovatheme.myshopify.com/cdn/shop/products/3_de52e862-f899-40ad-9b0e-36429d6c6e88.jpg?v=1598340377&width=1024"
        },
        // NEW MODERN CLOTHES ADDED BELOW
        { 
            id: 11, 
            title: "Cyberpunk Hoodie Pro", 
            category: "STREET TECH", 
            price: "$119", 
            oldPrice: "$179", 
            badge: "HOT", 
            color: "purple",
            image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=300&fit=crop&crop=center"
        },
        { 
            id: 12, 
            title: "Neo-Jacket LED", 
            category: "FUTURE WEAR", 
            price: "$199", 
            oldPrice: "$299", 
            badge: "NEW", 
            color: "cyan",
            image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=300&fit=crop&crop=center"
        },
        { 
            id: 13, 
            title: "Smart Yoga Set", 
            category: "FITNESS TECH", 
            price: "$89", 
            oldPrice: "$139", 
            badge: "AI", 
            color: "pink",
            image: "https://image.made-in-china.com/2f0j00ykNiFQtqZozg/Men-prime-S-Shrit-Corduroy-Henley-Collar-Casual-Shirts-for-Man.webp"
        },
        { 
            id: 14, 
            title: "Digital Blazer X", 
            category: "BUSINESS TECH", 
            price: "$179", 
            oldPrice: "$259", 
            badge: "NEW", 
            color: "purple",
            image: "https://images.unsplash.com/photo-1593030103066-0093718efeb9?w=400&h=300&fit=crop&crop=center"
        },
        { 
            id: 15, 
            title: "AR Gaming Hoodie", 
            category: "GAMER WEAR", 
            price: "$139", 
            oldPrice: "$199", 
            badge: "HOT", 
            color: "cyan",
            image: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=400&h=300&fit=crop&crop=center"
        },
        { 
            id: 16, 
            title: "Solar Charging Tee", 
            category: "ECO TECH", 
            price: "$69", 
            oldPrice: "$99", 
            badge: "AI", 
            color: "pink",
            image: "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?w=400&h=300&fit=crop&crop=center"
        },
        { 
            id: 17, 
            title: "Full Sleeve Shrit For Men", 
            category: "FOOTWEAR TECH", 
            price: "$159", 
            oldPrice: "$229", 
            badge: "NEW", 
            color: "purple",
            image: "https://img.drz.lazcdn.com/static/bd/p/04b54ed2846b7035faae024be0bcb5a0.jpg_720x720q80.jpg"
        },
        { 
            id: 18, 
            title: "Smart Winter Coat", 
            category: "SEASONAL TECH", 
            price: "$229", 
            oldPrice: "$349", 
            badge: "HOT", 
            color: "cyan",
            image: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=400&h=300&fit=crop&crop=center"
        },
        { 
            id: 19, 
            title: "Holographic Dress", 
            category: "PARTY TECH", 
            price: "$149", 
            oldPrice: "$219", 
            badge: "NEW", 
            color: "pink",
            image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=400&h=300&fit=crop&crop=center"
        },
        { 
            id: 20, 
            title: "Bio-Sensing Leggings", 
            category: "HEALTH TECH", 
            price: "$99", 
            oldPrice: "$149", 
            badge: "AI", 
            color: "purple",
            image: "https://ognx.com/cdn/shop/files/Yoga-Basic-Biker-Tencel_-Bio-Baumwolle-Kira---schwarz_b_19a5a05f-46f4-4261-bbf0-00884e429788_432x518_crop_center.jpg?v=1719919294"
        },
        { 
            id: 21, 
            title: "NFT Hoodie Collectible", 
            category: "DIGITAL FASHION", 
            price: "$199", 
            oldPrice: "$299", 
            badge: "HOT", 
            color: "cyan",
            image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=300&fit=crop&crop=center"
        },
        { 
            id: 22, 
            title: "Smart Swimwear Pro", 
            category: "AQUA TECH", 
            price: "$79", 
            oldPrice: "$119", 
            badge: "NEW", 
            color: "pink",
            image: "https://images.unsplash.com/photo-1581338834647-b0fb40704e21?w=400&h=300&fit=crop&crop=center"
        },
        { 
            id: 23, 
            title: "VR Ready Jumpsuit", 
            category: "IMMERSIVE WEAR", 
            price: "$169", 
            oldPrice: "$249", 
            badge: "AI", 
            color: "purple",
            image: "https://images.unsplash.com/photo-1593030103066-0093718efeb9?w=400&h=300&fit=crop&crop=center"
        },
        { 
            id: 24, 
            title: "Quantum Leather Jacket", 
            category: "PREMIUM TECH", 
            price: "$279", 
            oldPrice: "$399", 
            badge: "HOT", 
            color: "cyan",
            image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=300&fit=crop&crop=center"
        }
    ];

    const getColorClasses = (color) => {
        const colors = {
            cyan: {
                badge: "bg-cyan-500 text-gray-900",
                gradient: "from-cyan-500/20 to-cyan-600/20",
                border: "border-cyan-500/30",
                text: "text-cyan-400"
            },
            purple: {
                badge: "bg-purple-500 text-white",
                gradient: "from-purple-500/20 to-purple-600/20",
                border: "border-purple-500/30",
                text: "text-purple-400"
            },
            pink: {
                badge: "bg-pink-500 text-white",
                gradient: "from-pink-500/20 to-pink-600/20",
                border: "border-pink-500/30",
                text: "text-pink-400"
            }
        };
        return colors[color] || colors.cyan;
    };

    // Group cards by category for better organization
    const categories = {
        "TRENDING NOW": cards.slice(0, 8),
        "NEW ARRIVALS": cards.slice(8, 16),
        "BEST SELLERS": cards.slice(16, 24)
    };

    return (
        <section className="min-h-screen bg-gray-900 py-20 relative overflow-hidden">
            {/* Same Animated Background as Navbar */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-purple-900/30 to-cyan-900/20"></div>
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]"></div>
            
            {/* Ambient Lights */}
            <div className="absolute top-0 left-0 w-72 h-72 bg-purple-600 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-pulse"></div>
            <div className="absolute bottom-0 right-0 w-72 h-72 bg-cyan-600 rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-pulse delay-1000"></div>

            <div className="relative z-10 container mx-auto px-4">
                {/* Header */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center space-x-2 bg-white/5 backdrop-blur-xl rounded-2xl px-4 py-3 border border-white/10 mb-6">
                        <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                        <span className="text-sm font-medium text-white">🚀 ULTIMATE TECH FASHION COLLECTION</span>
                    </div>
                    <h2 className="text-5xl md:text-6xl font-black text-white mb-6">
                        FUTURE FASHION
                        <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent block">REDEFINED</span>
                    </h2>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light">
                        Discover the next generation of smart clothing with AI, IoT, and cutting-edge fabric technology.
                    </p>
                </div>

                {/* Category Navigation */}
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {['ALL COLLECTIONS', 'SMART WEAR', 'STREET TECH', 'FUTURE WEAR', 'DIGITAL FASHION', 'ECO TECH'].map((category) => (
                        <button
                            key={category}
                            className="px-6 py-3 bg-white/5 backdrop-blur-sm border border-white/10 text-white rounded-2xl hover:border-cyan-500/50 hover:bg-cyan-500/10 transition-all duration-300 font-medium"
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Cards Grid by Categories */}
                {Object.entries(categories).map(([categoryName, categoryCards]) => (
                    <div key={categoryName} className="mb-16">
                        {/* Category Header */}
                        <div className="flex items-center justify-between mb-8">
                            <div>
                                <h3 className="text-3xl font-black text-white mb-2">
                                    {categoryName}
                                </h3>
                                <div className="w-20 h-1 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full"></div>
                            </div>
                            <Link 
                                to="/all-shirts" 
                                className="text-cyan-400 hover:text-cyan-300 transition-colors duration-300 font-medium flex items-center space-x-2"
                            >
                                <span>View All</span>
                                <span>→</span>
                            </Link>
                        </div>

                        {/* Cards Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {categoryCards.map((card) => {
                                const color = getColorClasses(card.color);
                                return (
                                    <div key={card.id} className="group relative bg-gray-900 rounded-3xl p-4 border border-white/10 hover:border-cyan-500/30 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl overflow-hidden">
                                        
                                        {/* Background Glow */}
                                        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                        
                                        {/* Animated Border */}
                                        <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-cyan-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                            <div className="absolute inset-[1.5px] rounded-3xl bg-gray-900"></div>
                                        </div>

                                        <div className="relative z-10">
                                            {/* Image Section */}
                                            <div className="relative mb-4">
                                                <div className="w-full h-48 bg-gray-800 rounded-2xl overflow-hidden relative group/image">
                                                    <img 
                                                        src={card.image} 
                                                        alt={card.title}
                                                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                                    />
                                                    {/* Overlay Gradient */}
                                                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                                    
                                                    {/* Favorite Button */}
                                                    <button className="absolute top-3 right-3 bg-white/10 backdrop-blur-sm rounded-full p-2 border border-white/20 hover:border-pink-500/50 hover:bg-pink-500/20 transition-all duration-300 opacity-0 group-hover:opacity-100">
                                                        <span className="text-sm">❤️</span>
                                                    </button>
                                                </div>
                                                
                                                {/* Badge */}
                                                <div className="absolute top-3 left-3">
                                                    <div className={`${color.badge} text-xs px-2 py-1 rounded-full font-bold shadow-lg`}>
                                                        {card.badge}
                                                    </div>
                                                </div>

                                                {/* Special Features Icons */}
                                                <div className="absolute bottom-3 left-3 flex space-x-2">
                                                    <div className="bg-black/50 backdrop-blur-sm rounded-full p-1 text-xs text-white">
                                                        🔋
                                                    </div>
                                                    <div className="bg-black/50 backdrop-blur-sm rounded-full p-1 text-xs text-white">
                                                        📱
                                                    </div>
                                                    <div className="bg-black/50 backdrop-blur-sm rounded-full p-1 text-xs text-white">
                                                        🌡️
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Content */}
                                            <div className="space-y-3">
                                                {/* Category */}
                                                <p className={`text-xs font-medium ${color.text} bg-white/5 px-2 py-1 rounded-full border border-white/10 inline-block`}>
                                                    {card.category}
                                                </p>

                                                {/* Title */}
                                                <h3 className="text-lg font-black text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-purple-400 group-hover:bg-clip-text transition-all duration-500">
                                                    {card.title}
                                                </h3>

                                                {/* Price */}
                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-baseline space-x-2">
                                                        <span className="text-xl font-black text-white">{card.price}</span>
                                                        <span className="text-gray-500 text-sm line-through">{card.oldPrice}</span>
                                                    </div>
                                                    <div className="flex items-center space-x-1 bg-white/5 backdrop-blur-sm rounded-full px-2 py-1 border border-white/10">
                                                        <span className="text-yellow-400 text-xs">⭐</span>
                                                        <span className="text-white text-xs font-medium">4.8</span>
                                                    </div>
                                                </div>

                                                {/* Button Group */}
                                                <div className="flex space-x-2">
                                                    {/* Add to Cart Button */}
                                                    <button className="flex-1 group/btn bg-gradient-to-r from-cyan-500 to-purple-600 text-white py-3 rounded-2xl font-bold hover:from-cyan-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 relative overflow-hidden">
                                                        <div className="absolute -inset-1 bg-cyan-500 rounded-2xl blur opacity-30 group-hover/btn:opacity-50 transition duration-300"></div>
                                                        <span className="relative flex items-center justify-center space-x-2 text-sm">
                                                            <span>Add to Cart</span>
                                                            <span className="transform group-hover/btn:translate-x-1 transition-transform">→</span>
                                                        </span>
                                                    </button>

                                                    {/* View Details Button */}
                                                    <Link to={`/shirt/${card.id}`} className="flex-1">
                                                        <button className="w-full group/details bg-white/10 backdrop-blur-sm border border-white/20 text-white py-3 rounded-2xl font-bold hover:bg-white/20 hover:border-cyan-500/50 transform hover:scale-105 transition-all duration-300">
                                                            <span className="flex items-center justify-center space-x-2 text-sm">
                                                                <span>Details</span>
                                                                <span className="transform group-hover/details:translate-x-1 transition-transform">→</span>
                                                            </span>
                                                        </button>
                                                    </Link>
                                                </div>

                                                {/* Quick Actions */}
                                                <div className="flex justify-between items-center pt-2">
                                                    <button className="text-xs text-gray-400 hover:text-cyan-400 transition-colors duration-300 flex items-center space-x-1">
                                                        <span>❤️</span>
                                                        <span>Wishlist</span>
                                                    </button>
                                                    <button className="text-xs text-gray-400 hover:text-purple-400 transition-colors duration-300 flex items-center space-x-1">
                                                        <span>👁️</span>
                                                        <span>Quick View</span>
                                                    </button>
                                                    <button className="text-xs text-gray-400 hover:text-pink-400 transition-colors duration-300 flex items-center space-x-1">
                                                        <span>🔄</span>
                                                        <span>Compare</span>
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
                    </div>
                ))}

                {/* Bottom CTA */}
                <div className="text-center mt-16">
                    <div className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 backdrop-blur-sm rounded-3xl border border-white/10 p-8 mb-8">
                        <h3 className="text-3xl font-black text-white mb-4">
                            READY TO EXPERIENCE THE FUTURE OF FASHION?
                        </h3>
                        <p className="text-gray-400 text-lg mb-6">
                            Join thousands of tech enthusiasts who have already upgraded their wardrobe with our smart clothing collection.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                            <Link to="/all-shirts">
                                <button className="group bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-12 py-6 rounded-2xl font-black text-lg hover:from-cyan-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 relative overflow-hidden">
                                    <div className="absolute -inset-1 bg-cyan-500 rounded-2xl blur opacity-30 group-hover:opacity-50 transition duration-300"></div>
                                    <span className="relative flex items-center space-x-3">
                                        <span>🚀 Explore All 24+ Products</span>
                                        <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                                    </span>
                                </button>
                            </Link>
                            
                            <button className="group border-2 border-cyan-500 text-cyan-400 px-8 py-6 rounded-2xl font-black text-lg hover:bg-cyan-500 hover:text-white transform hover:scale-105 transition-all duration-300">
                                <span className="flex items-center space-x-3">
                                    <span>⭐ Download Catalog</span>
                                </span>
                            </button>
                            
                            <button className="group border-2 border-purple-500 text-purple-400 px-8 py-6 rounded-2xl font-black text-lg hover:bg-purple-500 hover:text-white transform hover:scale-105 transition-all duration-300">
                                <span className="flex items-center space-x-3">
                                    <span>🔥 Limited Time Offers</span>
                                </span>
                            </button>
                        </div>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
                            <div className="text-2xl font-black text-cyan-400">24+</div>
                            <div className="text-gray-400 text-sm">Tech Products</div>
                        </div>
                        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
                            <div className="text-2xl font-black text-purple-400">4.8★</div>
                            <div className="text-gray-400 text-sm">Average Rating</div>
                        </div>
                        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
                            <div className="text-2xl font-black text-pink-400">2K+</div>
                            <div className="text-gray-400 text-sm">Happy Customers</div>
                        </div>
                        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
                            <div className="text-2xl font-black text-green-400">24/7</div>
                            <div className="text-gray-400 text-sm">Tech Support</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Card;