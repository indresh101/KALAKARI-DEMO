import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { CurrentUser } from '../App';
import { ArrowLeft, MapPin, Phone, MessageSquare, Navigation, Clock } from 'lucide-react';

interface NearbyMarketsProps {
  currentUser: CurrentUser;
  onBack: () => void;
}

const demoMarkets = [
  {
    id: 1,
    name: 'Shree Textile Market',
    distance: 5,
    phone: '9876543210',
    address: 'Main Road, Kolhapur',
    speciality: 'Textiles & Handlooms',
    openHours: '9 AM - 6 PM',
    rating: 4.5,
    products: ['Cotton Scarves', 'Sarees', 'Handwoven Fabrics'],
    buyerName: 'Rajesh Merchant',
    verified: true
  },
  {
    id: 2,
    name: 'Mira Wholesale Hub',
    distance: 12,
    phone: '9123456780',
    address: 'Industrial Area, Sangli',
    speciality: 'Pottery & Crafts',
    openHours: '8 AM - 7 PM',
    rating: 4.2,
    products: ['Clay Pots', 'Decorative Items', 'Traditional Crafts'],
    buyerName: 'Priya Wholesalers',
    verified: true
  },
  {
    id: 3,
    name: 'Village Craft Center',
    distance: 8,
    phone: '9988776655',
    address: 'Gandhi Chowk, Satara',
    speciality: 'Mixed Handicrafts',
    openHours: '10 AM - 5 PM',
    rating: 4.0,
    products: ['Bamboo Items', 'Wooden Crafts', 'Metal Work'],
    buyerName: 'Sunil Traders',
    verified: false
  }
];

export function NearbyMarkets({ currentUser, onBack }: NearbyMarketsProps) {
  const [selectedMarket, setSelectedMarket] = useState<number | null>(null);
  const [showMap, setShowMap] = useState(false);

  const handleCall = (phone: string, marketName: string) => {
    alert(`Calling ${marketName} at ${phone}...`);
  };

  const handleMessage = (marketName: string) => {
    alert(`Opening chat with ${marketName}...`);
  };

  const handleGetDirections = (marketName: string) => {
    alert(`Opening map directions to ${marketName}...`);
    setShowMap(true);
  };

  const selectedMarketData = selectedMarket ? demoMarkets.find(m => m.id === selectedMarket) : null;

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
            <h1 className="text-2xl">Nearby Markets & Direct Contact</h1>
            <p className="text-purple-100">Connect directly with local market owners</p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-4">
        {/* Market Details Modal */}
        {selectedMarketData && (
          <Card className="mb-6 border-2 border-purple-200">
            <CardHeader className="bg-gradient-to-r from-purple-50 to-purple-100">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-xl flex items-center gap-2">
                    {selectedMarketData.name}
                    {selectedMarketData.verified && (
                      <Badge className="bg-green-500">Verified</Badge>
                    )}
                  </CardTitle>
                  <p className="text-gray-600">{selectedMarketData.speciality}</p>
                </div>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => setSelectedMarket(null)}
                >
                  Close
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-purple-600" />
                    <div>
                      <p>{selectedMarketData.address}</p>
                      <p className="text-sm text-gray-600">{selectedMarketData.distance} km away</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-purple-600" />
                    <p>{selectedMarketData.openHours}</p>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-purple-600" />
                    <p>{selectedMarketData.phone}</p>
                  </div>
                  
                  <div>
                    <h4 className="mb-2">Contact Person</h4>
                    <p>{selectedMarketData.buyerName}</p>
                  </div>
                  
                  <div>
                    <h4 className="mb-2">Products in Demand</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedMarketData.products.map((product, index) => (
                        <Badge key={index} variant="outline" className="bg-purple-50">
                          {product}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <h4 className="text-blue-800 mb-2">💡 Direct Contact Benefits</h4>
                    <p className="text-blue-700 text-sm">
                      Call or message market owners directly to confirm orders, 
                      negotiate prices, and build long-term business relationships.
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <Button 
                      onClick={() => handleCall(selectedMarketData.phone, selectedMarketData.name)}
                      className="bg-green-600 hover:bg-green-700"
                    >
                      <Phone className="w-4 h-4 mr-2" />
                      Call Now
                    </Button>
                    
                    <Button 
                      variant="outline"
                      onClick={() => handleMessage(selectedMarketData.name)}
                      className="border-purple-300 text-purple-700"
                    >
                      <MessageSquare className="w-4 h-4 mr-2" />
                      Message
                    </Button>
                    
                    <Button 
                      variant="outline"
                      onClick={() => handleGetDirections(selectedMarketData.name)}
                      className="col-span-2 border-blue-300 text-blue-700"
                    >
                      <Navigation className="w-4 h-4 mr-2" />
                      Get Directions
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Info Banner */}
        <Card className="mb-6 bg-purple-50 border-purple-200">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                <MapPin className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="text-purple-800">
                  <strong>Direct Contact:</strong> Build relationships with local market owners. 
                  Call or message them directly to confirm orders and discuss business opportunities.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Map View Toggle */}
        <div className="flex gap-4 mb-6">
          <Button 
            variant={showMap ? "default" : "outline"}
            onClick={() => setShowMap(!showMap)}
            className={showMap ? "bg-purple-600 hover:bg-purple-700" : "border-purple-300 text-purple-700"}
          >
            <MapPin className="w-4 h-4 mr-2" />
            {showMap ? 'List View' : 'Map View'}
          </Button>
        </div>

        {/* Map or List View */}
        {showMap ? (
          <Card className="mb-6">
            <CardContent className="p-6">
              <div className="h-96 bg-gray-100 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-16 h-16 text-purple-400 mx-auto mb-4" />
                  <h3 className="text-xl mb-2">Interactive Map</h3>
                  <p className="text-gray-600 mb-4">
                    Shows nearby markets with routes and estimated travel times
                  </p>
                  <div className="space-y-2">
                    {demoMarkets.map((market) => (
                      <div key={market.id} className="flex items-center justify-between p-2 bg-white rounded border">
                        <span>📍 {market.name}</span>
                        <Badge variant="outline">{market.distance} km</Badge>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {demoMarkets.map((market) => (
              <Card 
                key={market.id}
                className="cursor-pointer transition-all duration-200 hover:shadow-lg hover:scale-105"
                onClick={() => setSelectedMarket(market.id)}
              >
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <Badge 
                      variant={market.verified ? "default" : "outline"}
                      className={market.verified ? "bg-green-500" : ""}
                    >
                      {market.verified ? 'Verified' : 'Unverified'}
                    </Badge>
                    <Badge variant="outline">{market.distance} km</Badge>
                  </div>
                  <CardTitle className="text-lg">{market.name}</CardTitle>
                  <p className="text-gray-600">{market.speciality}</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      <span className="text-sm">{market.address}</span>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-gray-400" />
                      <span className="text-sm">{market.phone}</span>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <span className="text-sm">{market.openHours}</span>
                    </div>
                    
                    <div>
                      <p className="text-sm text-gray-600 mb-2">In Demand:</p>
                      <div className="flex flex-wrap gap-1">
                        {market.products.slice(0, 2).map((product, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {product}
                          </Badge>
                        ))}
                        {market.products.length > 2 && (
                          <Badge variant="outline" className="text-xs">
                            +{market.products.length - 2} more
                          </Badge>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex gap-2 pt-2">
                      <Button 
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCall(market.phone, market.name);
                        }}
                        className="flex-1 bg-green-600 hover:bg-green-700 text-xs"
                      >
                        <Phone className="w-3 h-3 mr-1" />
                        Call
                      </Button>
                      
                      <Button 
                        size="sm"
                        variant="outline"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleMessage(market.name);
                        }}
                        className="flex-1 text-xs"
                      >
                        <MessageSquare className="w-3 h-3 mr-1" />
                        Message
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}