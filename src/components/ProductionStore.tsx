import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { CurrentUser } from '../App';
import { ArrowLeft, ShoppingCart, Star, Filter, Search, Package } from 'lucide-react';

interface ProductionStoreProps {
  currentUser: CurrentUser;
  onBack: () => void;
}

const storeProducts = [
  {
    id: 1,
    name: 'Professional Sewing Machine',
    price: 12000,
    originalPrice: 15000,
    category: 'Textile Equipment',
    rating: 4.5,
    reviews: 127,
    image: '🪡',
    description: 'High-quality sewing machine perfect for textile artisans',
    inStock: true,
    recommended: true,
    trade: 'Textile'
  },
  {
    id: 2,
    name: 'Premium Thread Set (50 Colors)',
    price: 450,
    originalPrice: 600,
    category: 'Materials',
    rating: 4.3,
    reviews: 89,
    image: '🧵',
    description: 'Complete set of high-quality threads for various projects',
    inStock: true,
    recommended: false,
    trade: 'Textile'
  },
  {
    id: 3,
    name: 'Electric Potter\'s Wheel',
    price: 9500,
    originalPrice: 12000,
    category: 'Pottery Equipment',
    rating: 4.7,
    reviews: 56,
    image: '🏺',
    description: 'Electric potter\'s wheel for professional pottery work',
    inStock: true,
    recommended: true,
    trade: 'Pottery'
  },
  {
    id: 4,
    name: 'Clay Sculpting Tool Set',
    price: 350,
    originalPrice: 450,
    category: 'Tools',
    rating: 4.2,
    reviews: 34,
    image: '🔧',
    description: '15-piece professional clay sculpting tool set',
    inStock: false,
    recommended: false,
    trade: 'Pottery'
  },
  {
    id: 5,
    name: 'Wooden Carving Kit',
    price: 800,
    originalPrice: 1000,
    category: 'Woodwork',
    rating: 4.6,
    reviews: 78,
    image: '🪵',
    description: 'Complete kit for wooden handicraft creation',
    inStock: true,
    recommended: true,
    trade: 'Woodwork'
  },
  {
    id: 6,
    name: 'Metal Engraving Tools',
    price: 1200,
    originalPrice: 1500,
    category: 'Metalwork',
    rating: 4.4,
    reviews: 23,
    image: '⚒️',
    description: 'Professional metal engraving and design tools',
    inStock: true,
    recommended: false,
    trade: 'Metalwork'
  }
];

export function ProductionStore({ currentUser, onBack }: ProductionStoreProps) {
  const [cart, setCart] = useState<number[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showRecommended, setShowRecommended] = useState(false);

  const categories = ['All', 'Textile Equipment', 'Materials', 'Pottery Equipment', 'Tools', 'Woodwork', 'Metalwork'];
  
  const filteredProducts = storeProducts.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesRecommended = !showRecommended || product.recommended;
    return matchesSearch && matchesCategory && matchesRecommended;
  });

  const addToCart = (productId: number) => {
    setCart([...cart, productId]);
  };

  const removeFromCart = (productId: number) => {
    setCart(cart.filter(id => id !== productId));
  };

  const isInCart = (productId: number) => cart.includes(productId);

  const getTotalPrice = () => {
    return cart.reduce((total, productId) => {
      const product = storeProducts.find(p => p.id === productId);
      return total + (product?.price || 0);
    }, 0);
  };

  const handleCheckout = () => {
    if (cart.length > 0) {
      alert(`Order placed successfully!\nTotal: ₹${getTotalPrice()}\nItems: ${cart.length}`);
      setCart([]);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-purple-700 text-white p-4">
        <div className="max-w-6xl mx-auto flex items-center gap-4">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={onBack}
            className="text-white hover:bg-white/10"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <div className="flex-1">
            <h1 className="text-2xl">Production Support Store</h1>
            <p className="text-purple-100">Tools and materials recommended for your trade</p>
          </div>
          {cart.length > 0 && (
            <div className="flex items-center gap-2">
              <ShoppingCart className="w-5 h-5" />
              <Badge className="bg-white text-purple-700">
                {cart.length} items - ₹{getTotalPrice()}
              </Badge>
            </div>
          )}
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-4">
        {/* Info Banner */}
        <Card className="mb-6 bg-purple-50 border-purple-200">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                <Package className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="text-purple-800">
                  <strong>Smart Recommendations:</strong> Tools and materials are suggested based on your trade and current projects. 
                  Compare prices and order directly from verified suppliers.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Search and Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <Input 
              placeholder="Search tools and materials..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <div className="flex gap-2">
            <select 
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 border rounded-lg"
            >
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
            
            <Button 
              variant={showRecommended ? "default" : "outline"}
              onClick={() => setShowRecommended(!showRecommended)}
              className={showRecommended ? "bg-purple-600 hover:bg-purple-700" : ""}
            >
              <Filter className="w-4 h-4 mr-2" />
              Recommended
            </Button>
          </div>
        </div>

        {/* Shopping Cart Summary */}
        {cart.length > 0 && (
          <Card className="mb-6 border-purple-200">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5" />
                  Shopping Cart ({cart.length} items)
                </CardTitle>
                <Button 
                  onClick={handleCheckout}
                  className="bg-green-600 hover:bg-green-700"
                >
                  Checkout - ₹{getTotalPrice()}
                </Button>
              </div>
            </CardHeader>
          </Card>
        )}

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <Card 
              key={product.id}
              className="transition-all duration-200 hover:shadow-lg hover:scale-105"
            >
              <CardHeader>
                <div className="flex items-center justify-between">
                  {product.recommended && (
                    <Badge className="bg-yellow-500 hover:bg-yellow-600">
                      Recommended
                    </Badge>
                  )}
                  <Badge 
                    variant={product.inStock ? "default" : "destructive"}
                    className={product.inStock ? "bg-green-500" : ""}
                  >
                    {product.inStock ? 'In Stock' : 'Out of Stock'}
                  </Badge>
                </div>
                <div className="text-4xl text-center mb-2">{product.image}</div>
                <CardTitle className="text-lg text-center">{product.name}</CardTitle>
                <p className="text-gray-600 text-sm text-center">{product.category}</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <p className="text-sm text-gray-600">{product.description}</p>
                  
                  <div className="flex items-center gap-2">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600">({product.reviews} reviews)</span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <span className="text-2xl text-green-600">₹{product.price}</span>
                    {product.originalPrice > product.price && (
                      <span className="text-lg text-gray-400 line-through">₹{product.originalPrice}</span>
                    )}
                  </div>
                  
                  {product.originalPrice > product.price && (
                    <Badge variant="outline" className="bg-green-50 text-green-700">
                      Save ₹{product.originalPrice - product.price}
                    </Badge>
                  )}
                  
                  <Button 
                    onClick={() => isInCart(product.id) ? removeFromCart(product.id) : addToCart(product.id)}
                    disabled={!product.inStock}
                    className={`w-full ${
                      isInCart(product.id) 
                        ? 'bg-red-600 hover:bg-red-700' 
                        : 'bg-purple-600 hover:bg-purple-700'
                    }`}
                  >
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    {isInCart(product.id) ? 'Remove from Cart' : 'Add to Cart'}
                  </Button>
                  
                  {product.recommended && (
                    <div className="p-2 bg-yellow-50 rounded text-sm text-yellow-800">
                      💡 Recommended for {product.trade} artisans
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <Card className="text-center p-8">
            <CardContent>
              <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl mb-2">No products found</h3>
              <p className="text-gray-600">Try adjusting your search or filters</p>
            </CardContent>
          </Card>
        )}

        {/* Trade Recommendations */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Recommended for Your Trade</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-blue-50 rounded-lg text-center">
                <div className="text-2xl mb-2">🎨</div>
                <h4>Textile Tools</h4>
                <p className="text-sm text-gray-600">Specialized for fabric work</p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg text-center">
                <div className="text-2xl mb-2">🏺</div>
                <h4>Pottery Equipment</h4>
                <p className="text-sm text-gray-600">Professional pottery tools</p>
              </div>
              <div className="p-4 bg-orange-50 rounded-lg text-center">
                <div className="text-2xl mb-2">🪵</div>
                <h4>Woodworking</h4>
                <p className="text-sm text-gray-600">Quality carving tools</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}