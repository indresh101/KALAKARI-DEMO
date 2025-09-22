import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { CurrentUser } from '../App';
import { ArrowLeft, Truck, Users, MapPin, Clock, DollarSign, Package } from 'lucide-react';

interface TransportSharingProps {
  currentUser: CurrentUser;
  onBack: () => void;
}

const demoVehicles = [
  {
    id: 1,
    name: 'Truck #12',
    route: 'Village Hub → Kolhapur Market',
    totalCost: 600,
    capacity: 500,
    usedCapacity: 300,
    participants: [
      { name: 'Monish', products: 'Cotton Scarves (50kg)', cost: 300 },
      { name: 'Ravi Kumar', products: 'Clay Pots (20kg)', cost: 200 },
    ],
    availableSpace: 200,
    costPerKg: 1.2,
    departureTime: '10:00 AM',
    estimatedArrival: '12:30 PM',
    driver: 'Akshat Transport',
    driverPhone: '9876543210'
  },
  {
    id: 2,
    name: 'Van #7',
    route: 'Village Hub → Sangli Market',
    totalCost: 350,
    capacity: 300,
    usedCapacity: 120,
    participants: [
      { name: 'Priya Devi', products: 'Handwoven Items (30kg)', cost: 140 },
    ],
    availableSpace: 180,
    costPerKg: 1.17,
    departureTime: '2:00 PM',
    estimatedArrival: '4:00 PM',
    driver: 'Mahesh Logistics',
    driverPhone: '9123456789'
  },
  {
    id: 3,
    name: 'Tempo #3',
    route: 'Village Hub → Satara Market',
    totalCost: 400,
    capacity: 200,
    usedCapacity: 180,
    participants: [
      { name: 'Ganesh Artisan', products: 'Metal Crafts (80kg)', cost: 320 },
      { name: 'Lata Crafts', products: 'Bamboo Items (20kg)', cost: 80 },
    ],
    availableSpace: 20,
    costPerKg: 2.0,
    departureTime: '11:00 AM',
    estimatedArrival: '1:30 PM',
    driver: 'Kumar Transport',
    driverPhone: '9988776655'
  }
];

export function TransportSharing({ currentUser, onBack }: TransportSharingProps) {
  const [selectedVehicle, setSelectedVehicle] = useState<number | null>(null);
  const [bookingQuantity, setBookingQuantity] = useState('');

  const handleBookSpace = (vehicleId: number) => {
    const vehicle = demoVehicles.find(v => v.id === vehicleId);
    if (vehicle && bookingQuantity) {
      const cost = Math.round(parseFloat(bookingQuantity) * vehicle.costPerKg);
      alert(`Booking confirmed!\nSpace: ${bookingQuantity}kg\nCost: ₹${cost}\nVehicle: ${vehicle.name}`);
      setBookingQuantity('');
      setSelectedVehicle(null);
    }
  };

  const selectedVehicleData = selectedVehicle ? demoVehicles.find(v => v.id === selectedVehicle) : null;

  // Role-specific content rendering
  const renderRoleSpecificContent = () => {
    if (currentUser?.role === 'driver') {
      return (
        <Card className="mb-6 bg-orange-50 border-orange-200">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center">
                <Truck className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="text-orange-800">
                  <strong>Driver Dashboard:</strong> Manage your vehicle routes, coordinate pickups with artisans, 
                  and optimize delivery schedules for maximum efficiency and earnings.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      );
    }

    if (currentUser?.role === 'buyer') {
      return (
        <Card className="mb-6 bg-green-50 border-green-200">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                <Users className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="text-green-800">
                  <strong>Buyer Transport:</strong> Track your product deliveries, view transport schedules, 
                  and coordinate with drivers for timely receipt of your orders.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      );
    }

    // Default artisan view
    return (
      <Card className="mb-6 bg-purple-50 border-purple-200">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
              <Users className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="text-purple-800">
                <strong>Smart Consolidation:</strong> Automatically groups deliveries and splits transport costs. 
                Save up to 60% on shipping by sharing rides with other artisans.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  // Driver-specific vehicle management view
  if (currentUser?.role === 'driver') {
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
              <h1 className="text-2xl">Driver Dashboard</h1>
              <p className="text-purple-100">Manage vehicles, routes, and coordinate pickups</p>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto p-4">
          {renderRoleSpecificContent()}

          {/* Driver Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            <Card>
              <CardContent className="p-6 text-center">
                <Package className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <div className="text-2xl text-blue-600">6</div>
                <p className="text-gray-600">Today's Pickups</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6 text-center">
                <DollarSign className="w-8 h-8 text-green-600 mx-auto mb-2" />
                <div className="text-2xl text-green-600">₹1,350</div>
                <p className="text-gray-600">Today's Earnings</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6 text-center">
                <Truck className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                <div className="text-2xl text-orange-600">45</div>
                <p className="text-gray-600">Distance (km)</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <Users className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                <div className="text-2xl text-purple-600">8</div>
                <p className="text-gray-600">Active Bookings</p>
              </CardContent>
            </Card>
          </div>

          {/* My Vehicles */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>My Vehicles</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {demoVehicles.map((vehicle) => (
                  <Card key={vehicle.id} className="border-2 border-orange-200">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h4>{vehicle.name}</h4>
                        <Badge className="bg-orange-500">Active</Badge>
                      </div>
                      
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Route:</span>
                          <span>{vehicle.route}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Departure:</span>
                          <span>{vehicle.departureTime}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Participants:</span>
                          <span>{vehicle.participants.length} artisans</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Revenue:</span>
                          <span className="text-green-600">₹{vehicle.totalCost}</span>
                        </div>
                      </div>
                      
                      <div className="mt-3">
                        <div className="flex justify-between text-xs mb-1">
                          <span>Capacity Utilization</span>
                          <span>{vehicle.usedCapacity}/{vehicle.capacity} kg</span>
                        </div>
                        <Progress value={(vehicle.usedCapacity / vehicle.capacity) * 100} className="h-2" />
                      </div>
                      
                      <Button 
                        className="w-full mt-3 bg-orange-600 hover:bg-orange-700"
                        onClick={() => alert(`Managing route for ${vehicle.name}`)}
                      >
                        Manage Route
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Pickup Requests */}
          <Card>
            <CardHeader>
              <CardTitle>Pending Pickup Requests</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { artisan: 'Monish', product: 'Cotton Scarves', weight: '25kg', location: 'Village Hub', contact: '9876543210' },
                  { artisan: 'Priya Devi', product: 'Clay Pots', weight: '15kg', location: 'Pottery Center', contact: '9123456789' },
                  { artisan: 'Ganesh Kumar', product: 'Metal Crafts', weight: '30kg', location: 'Workshop #3', contact: '9988776655' }
                ].map((request, index) => (
                  <Card key={index} className="p-4 border-2 border-orange-200 hover:border-orange-300 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                            📦
                          </div>
                          <div>
                            <h4 className="text-lg">{request.artisan}</h4>
                            <p className="text-sm text-gray-600">{request.product} - {request.weight}</p>
                          </div>
                        </div>
                        <div className="ml-13 space-y-1">
                          <p className="text-sm text-gray-600 flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {request.location}
                          </p>
                          <p className="text-sm text-blue-600 flex items-center gap-1">
                            <Package className="w-3 h-3" />
                            Ready for pickup
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-col gap-2">
                        <Button 
                          size="sm" 
                          className="bg-green-600 hover:bg-green-700"
                          onClick={() => alert(`Pickup accepted for ${request.artisan}!\nYour earnings: ₹150\nRoute updated automatically.`)}
                        >
                          Accept ₹150
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          className="border-blue-300 text-blue-700"
                          onClick={() => alert(`Calling ${request.artisan} at ${request.contact}...`)}
                        >
                          📞 Call
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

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
            <h1 className="text-2xl">Transport & Cost Sharing</h1>
            <p className="text-purple-100">Consolidate deliveries and split transport costs</p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-4">
        {/* Vehicle Details Modal */}
        {selectedVehicleData && (
          <Card className="mb-6 border-2 border-purple-200">
            <CardHeader className="bg-gradient-to-r from-purple-50 to-purple-100">
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl">{selectedVehicleData.name} - Booking Details</CardTitle>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => setSelectedVehicle(null)}
                >
                  Close
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <h4 className="mb-3">Route Information</h4>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-purple-600" />
                        <span>{selectedVehicleData.route}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-purple-600" />
                        <span>Departure: {selectedVehicleData.departureTime}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-purple-600" />
                        <span>Arrival: {selectedVehicleData.estimatedArrival}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="mb-3">Current Participants</h4>
                    <div className="space-y-3">
                      {selectedVehicleData.participants.map((participant, index) => (
                        <div key={index} className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex justify-between items-center">
                            <div>
                              <p>{participant.name}</p>
                              <p className="text-sm text-gray-600">{participant.products}</p>
                            </div>
                            <div className="text-lg text-green-600">₹{participant.cost}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="mb-3">Space & Cost Details</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span>Total Capacity:</span>
                        <span>{selectedVehicleData.capacity} kg</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Used Space:</span>
                        <span>{selectedVehicleData.usedCapacity} kg</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Available Space:</span>
                        <span className="text-green-600">{selectedVehicleData.availableSpace} kg</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Cost per kg:</span>
                        <span>₹{selectedVehicleData.costPerKg}</span>
                      </div>
                    </div>
                    
                    <Progress 
                      value={(selectedVehicleData.usedCapacity / selectedVehicleData.capacity) * 100} 
                      className="h-3 mt-3" 
                    />
                  </div>
                  
                  {currentUser?.role === 'artisan' && selectedVehicleData.availableSpace > 0 && (
                    <div className="p-4 border-2 border-dashed border-purple-200 rounded-lg">
                      <h4 className="mb-3">Book Your Space</h4>
                      <div className="space-y-3">
                        <div>
                          <label className="block text-sm mb-1">Quantity (kg)</label>
                          <input 
                            type="number"
                            className="w-full p-2 border rounded-lg"
                            placeholder={`Max ${selectedVehicleData.availableSpace} kg`}
                            value={bookingQuantity}
                            onChange={(e) => setBookingQuantity(e.target.value)}
                            max={selectedVehicleData.availableSpace}
                          />
                        </div>
                        {bookingQuantity && (
                          <div className="p-3 bg-purple-50 rounded-lg">
                            <div className="flex justify-between">
                              <span>Estimated Cost:</span>
                              <span className="text-purple-700">
                                ₹{Math.round(parseFloat(bookingQuantity) * selectedVehicleData.costPerKg)}
                              </span>
                            </div>
                          </div>
                        )}
                        <Button 
                          onClick={() => handleBookSpace(selectedVehicleData.id)}
                          disabled={!bookingQuantity || parseFloat(bookingQuantity) > selectedVehicleData.availableSpace}
                          className="w-full bg-purple-600 hover:bg-purple-700"
                        >
                          Confirm Booking
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {renderRoleSpecificContent()}

        {/* Today's Savings */}
        <Card className="mb-6 bg-green-50 border-green-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <DollarSign className="w-8 h-8 text-green-600" />
                <div>
                  <h3 className="text-green-800">Today's Potential Savings</h3>
                  <p className="text-green-700">Join shared transport and save money</p>
                </div>
              </div>
              <div className="text-3xl text-green-600">₹300</div>
            </div>
          </CardContent>
        </Card>

        {/* Vehicles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {demoVehicles.map((vehicle) => {
            const utilizationPercent = (vehicle.usedCapacity / vehicle.capacity) * 100;
            const isAlmostFull = utilizationPercent > 80;
            
            return (
              <Card 
                key={vehicle.id}
                className="cursor-pointer transition-all duration-200 hover:shadow-lg hover:scale-105"
                onClick={() => setSelectedVehicle(vehicle.id)}
              >
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Truck className="w-6 h-6 text-purple-600" />
                      <CardTitle className="text-lg">{vehicle.name}</CardTitle>
                    </div>
                    <Badge 
                      variant={isAlmostFull ? "destructive" : "default"}
                      className={isAlmostFull ? "" : "bg-green-500"}
                    >
                      {isAlmostFull ? 'Almost Full' : 'Available'}
                    </Badge>
                  </div>
                  <p className="text-gray-600 text-sm">{vehicle.route}</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <span className="text-sm">Departs: {vehicle.departureTime}</span>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-gray-400" />
                      <span className="text-sm">{vehicle.participants.length} participant(s)</span>
                    </div>
                    
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Space Utilization</span>
                        <span>{vehicle.usedCapacity}/{vehicle.capacity} kg</span>
                      </div>
                      <Progress value={utilizationPercent} className="h-2" />
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-sm">Cost per kg:</span>
                      <span className="text-sm text-green-600">₹{vehicle.costPerKg}</span>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-sm">Available Space:</span>
                      <span className="text-sm">{vehicle.availableSpace} kg</span>
                    </div>
                    
                    {vehicle.participants.length > 0 && (
                      <div className="pt-2 border-t">
                        <p className="text-xs text-gray-600 mb-1">Sharing with:</p>
                        <div className="space-y-1">
                          {vehicle.participants.slice(0, 2).map((participant, index) => (
                            <div key={index} className="flex justify-between text-xs">
                              <span>{participant.name}</span>
                              <span className="text-green-600">₹{participant.cost}</span>
                            </div>
                          ))}
                          {vehicle.participants.length > 2 && (
                            <p className="text-xs text-gray-500">+{vehicle.participants.length - 2} more</p>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}