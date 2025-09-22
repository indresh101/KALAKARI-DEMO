import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { CurrentUser } from '../App';
import { ArrowLeft, Eye, TrendingUp, Package, Plus } from 'lucide-react';

interface ProductBookingProps {
  currentUser: CurrentUser;
  onBack: () => void;
}

const demoProducts = [
  {
    id: 1,
    name: 'Handwoven Cotton Scarf',
    stock: 10,
    basePrice: 200,
    highestBid: 250,
    bidder: 'Shashank Traders',
    image: '🧣',
    status: 'active',
    bids: [
      { bidder: 'Shashank Traders', amount: 250, time: '2 hours ago' },
      { bidder: 'Priya Textiles', amount: 240, time: '4 hours ago' },
      { bidder: 'Mumbai Exports', amount: 220, time: '6 hours ago' }
    ]
  },
  {
    id: 2,
    name: 'Clay Pottery Set',
    stock: 5,
    basePrice: 150,
    highestBid: 180,
    bidder: 'Art Gallery Mumbai',
    image: '🏺',
    status: 'pending',
    bids: [
      { bidder: 'Art Gallery Mumbai', amount: 180, time: '1 hour ago' },
      { bidder: 'Handicraft Store', amount: 165, time: '3 hours ago' }
    ]
  },
  {
    id: 3,
    name: 'Traditional Saree',
    stock: 3,
    basePrice: 800,
    highestBid: 950,
    bidder: 'Fashion House Pune',
    image: '👘',
    status: 'sold',
    bids: [
      { bidder: 'Fashion House Pune', amount: 950, time: '5 hours ago' },
      { bidder: 'Wedding Collections', amount: 900, time: '7 hours ago' }
    ]
  }
];

export function ProductBooking({ currentUser, onBack }: ProductBookingProps) {
  const [selectedProduct, setSelectedProduct] = useState<number | null>(null);
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [newBid, setNewBid] = useState('');
  const [products, setProducts] = useState(demoProducts);

  const handlePlaceBid = (productId: number) => {
    const bidAmount = parseFloat(newBid);
    if (!bidAmount || bidAmount <= 0) {
      alert('Please enter a valid bid amount');
      return;
    }

    const productIndex = products.findIndex(p => p.id === productId);
    if (productIndex === -1) return;

    const product = products[productIndex];
    
    if (bidAmount <= product.highestBid) {
      alert(`Bid must be higher than current highest bid of ₹${product.highestBid}`);
      return;
    }

    // Update the product with new bid
    const updatedProducts = [...products];
    const newBidEntry = {
      bidder: currentUser?.name || 'Anonymous Buyer',
      amount: bidAmount,
      time: 'Just now'
    };
    
    updatedProducts[productIndex] = {
      ...product,
      highestBid: bidAmount,
      bidder: currentUser?.name || 'Anonymous Buyer',
      bids: [newBidEntry, ...product.bids]
    };
    
    setProducts(updatedProducts);
    alert(`Bid of ₹${newBid} placed successfully! You are now the highest bidder.`);
    setNewBid('');
  };

  const selectedProductData = selectedProduct ? products.find(p => p.id === selectedProduct) : null;

  // Role-specific content rendering
  const renderRoleSpecificContent = () => {
    if (currentUser?.role === 'buyer') {
      return (
        <div className="mb-6">
          <Card className="bg-green-50 border-green-200">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-green-800">
                    <strong>Buyer Dashboard:</strong> Browse products from local artisans, place competitive bids, 
                    and secure the best deals for authentic handmade items.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      );
    }

    if (currentUser?.role === 'driver') {
      return (
        <div className="mb-6">
          <Card className="bg-orange-50 border-orange-200">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center">
                  <Package className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-orange-800">
                    <strong>Driver View:</strong> See products ready for pickup and delivery. 
                    Coordinate with artisans and buyers for efficient transport scheduling.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      );
    }

    // Default artisan view
    return (
      <Card className="mb-6 bg-purple-50 border-purple-200">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="text-purple-800">
                <strong>Smart Allocation:</strong> Products are automatically assigned to the highest bidder. 
                If an order is canceled, it's reallocated to the next highest bid.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  // Role-specific action buttons
  const renderActionButtons = () => {
    if (currentUser?.role === 'buyer') {
      return (
        <div className="flex gap-4 mb-6">
          <Button className="bg-green-600 hover:bg-green-700">
            <Eye className="w-4 h-4 mr-2" />
            Browse All Products
          </Button>
          <Button variant="outline" className="border-green-300 text-green-700">
            <TrendingUp className="w-4 h-4 mr-2" />
            My Bids & Orders
          </Button>
        </div>
      );
    }

    if (currentUser?.role === 'driver') {
      return (
        <div className="flex gap-4 mb-6">
          <Button className="bg-orange-600 hover:bg-orange-700">
            <Package className="w-4 h-4 mr-2" />
            Pickup Schedule
          </Button>
          <Button variant="outline" className="border-orange-300 text-orange-700">
            <TrendingUp className="w-4 h-4 mr-2" />
            Delivery Routes
          </Button>
        </div>
      );
    }

    // Artisan actions
    return (
      <div className="flex gap-4 mb-6">
        <Button 
          onClick={() => setShowAddProduct(true)}
          className="bg-purple-600 hover:bg-purple-700"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Product
        </Button>
        <Button variant="outline" className="border-purple-300 text-purple-700">
          <Package className="w-4 h-4 mr-2" />
          My Products
        </Button>
      </div>
    );
  };

  // Filter products based on role
  const getFilteredProducts = () => {
    if (currentUser?.role === 'driver') {
      // Show only sold/dispatched products for pickup
      return products.filter(product => product.status === 'sold' || product.status === 'pending');
    }
    return products; // Show all products for artisan and buyer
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
          <div>
            <h1 className="text-2xl">Smart Product Booking</h1>
            <p className="text-purple-100">
              {currentUser?.role === 'buyer' ? 'Browse and bid on authentic handmade products' :
               currentUser?.role === 'driver' ? 'Manage pickups and deliveries' :
               'Automatic bidding and order allocation'}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-4">
        {/* Product Details Modal - Enhanced for buyers */}
        {selectedProductData && (
          <Card className="mb-6 border-2 border-purple-200">
            <CardHeader className="bg-gradient-to-r from-purple-50 to-purple-100">
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl">{selectedProductData.name}</CardTitle>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => setSelectedProduct(null)}
                >
                  Close
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="text-6xl mb-4 text-center">{selectedProductData.image}</div>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span>Stock Available:</span>
                      <span>{selectedProductData.stock} units</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Base Price:</span>
                      <span>₹{selectedProductData.basePrice}/unit</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Highest Bid:</span>
                      <span className="text-green-600">₹{selectedProductData.highestBid}/unit</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Leading Bidder:</span>
                      <span>{selectedProductData.bidder}</span>
                    </div>
                    {currentUser?.role === 'driver' && (
                      <>
                        <div className="flex justify-between">
                          <span>Pickup Status:</span>
                          <Badge className={selectedProductData.status === 'sold' ? 'bg-green-500' : 'bg-yellow-500'}>
                            {selectedProductData.status === 'sold' ? 'Ready for Pickup' : 'Processing'}
                          </Badge>
                        </div>
                        <div className="flex justify-between">
                          <span>Delivery Address:</span>
                          <span className="text-sm">Kolhapur Market, Shop #12</span>
                        </div>
                      </>
                    )}
                  </div>
                </div>
                
                <div>
                  <h4 className="mb-3">Recent Bids</h4>
                  <div className="space-y-3">
                    {selectedProductData.bids.map((bid, index) => (
                      <div key={index} className="p-3 bg-gray-50 rounded-lg">
                        <div className="flex justify-between items-center">
                          <div>
                            <p>{bid.bidder}</p>
                            <p className="text-sm text-gray-600">{bid.time}</p>
                          </div>
                          <div className="text-lg text-green-600">₹{bid.amount}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  {currentUser?.role === 'buyer' && (
                    <div className="mt-6 p-4 border-2 border-dashed border-green-200 rounded-lg">
                      <Label htmlFor="bid">Place Your Bid</Label>
                      <div className="flex gap-2 mt-2">
                        <Input 
                          id="bid"
                          placeholder="Enter bid amount"
                          value={newBid}
                          onChange={(e) => setNewBid(e.target.value)}
                        />
                        <Button 
                          onClick={() => handlePlaceBid(selectedProductData.id)}
                          className="bg-green-600 hover:bg-green-700"
                        >
                          Place Bid
                        </Button>
                      </div>
                      <p className="text-xs text-gray-600 mt-2">
                        Current highest bid: ₹{selectedProductData.highestBid}
                      </p>
                    </div>
                  )}

                  {currentUser?.role === 'driver' && selectedProductData.status === 'sold' && (
                    <div className="mt-6 p-4 border-2 border-dashed border-orange-200 rounded-lg">
                      <h4 className="mb-3">Pickup Details</h4>
                      <div className="space-y-2 text-sm">
                        <p><strong>Pickup Location:</strong> Village Workshop #5</p>
                        <p><strong>Delivery Location:</strong> Kolhapur Market</p>
                        <p><strong>Contact:</strong> Shivaji Patil - 9876543210</p>
                        <p><strong>Weight:</strong> ~{selectedProductData.stock * 0.5}kg</p>
                      </div>
                      <Button 
                        className="w-full mt-3 bg-orange-600 hover:bg-orange-700"
                        onClick={() => alert('Pickup confirmed! Route added to schedule.')}
                      >
                        Confirm Pickup
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Role-specific info banner */}
        {renderRoleSpecificContent()}

        {/* Role-specific actions */}
        {renderActionButtons()}

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {getFilteredProducts().map((product) => (
            <Card 
              key={product.id}
              className="cursor-pointer transition-all duration-200 hover:shadow-lg hover:scale-105"
              onClick={() => setSelectedProduct(product.id)}
            >
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge 
                    variant={product.status === 'active' ? 'default' : 
                           product.status === 'sold' ? 'secondary' : 'outline'}
                    className={product.status === 'active' ? 'bg-green-500' : ''}
                  >
                    {product.status}
                  </Badge>
                  <Eye className="w-4 h-4 text-gray-400" />
                </div>
                <div className="text-4xl text-center mb-2">{product.image}</div>
                <CardTitle className="text-lg text-center">{product.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Stock:</span>
                    <span>{product.stock} units</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Base Price:</span>
                    <span>₹{product.basePrice}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Highest Bid:</span>
                    <span className="text-green-600">₹{product.highestBid}</span>
                  </div>
                  <Progress 
                    value={(product.highestBid / (product.basePrice * 1.5)) * 100} 
                    className="h-2" 
                  />
                  <p className="text-sm text-gray-600">
                    Leading: {product.bidder}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Add Product Modal */}
        {showAddProduct && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <Card className="w-full max-w-md">
              <CardHeader>
                <CardTitle>Add New Product</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="product-name">Product Name</Label>
                  <Input id="product-name" placeholder="Enter product name" />
                </div>
                <div>
                  <Label htmlFor="stock">Stock Quantity</Label>
                  <Input id="stock" type="number" placeholder="Enter quantity" />
                </div>
                <div>
                  <Label htmlFor="base-price">Base Price (₹)</Label>
                  <Input id="base-price" type="number" placeholder="Enter base price" />
                </div>
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    onClick={() => setShowAddProduct(false)}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button 
                    onClick={() => {
                      alert('Product added successfully!');
                      setShowAddProduct(false);
                    }}
                    className="flex-1 bg-purple-600 hover:bg-purple-700"
                  >
                    Add Product
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}