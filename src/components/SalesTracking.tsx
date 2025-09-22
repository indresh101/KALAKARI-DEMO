import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { CurrentUser } from '../App';
import { ArrowLeft, TrendingUp, Package, DollarSign, Clock, Eye } from 'lucide-react';

interface SalesTrackingProps {
  currentUser: CurrentUser;
  onBack: () => void;
}

const salesData = {
  today: {
    earnings: 2500,
    orders: 5,
    products: 15
  },
  thisWeek: {
    earnings: 12000,
    orders: 18,
    products: 45
  },
  thisMonth: {
    earnings: 45000,
    orders: 67,
    products: 150
  }
};

const orders = [
  {
    id: 'ORD001',
    product: 'Handwoven Cotton Scarf',
    quantity: 5,
    price: 250,
    total: 1250,
    status: 'sold',
    buyer: 'Ramesh Traders',
    date: '2024-01-20',
    deliveryDate: '2024-01-22'
  },
  {
    id: 'ORD002',
    product: 'Clay Pottery Set',
    quantity: 2,
    price: 180,
    total: 360,
    status: 'pending',
    buyer: 'Art Gallery Mumbai',
    date: '2024-01-19',
    deliveryDate: '2024-01-25'
  },
  {
    id: 'ORD003',
    product: 'Traditional Saree',
    quantity: 3,
    price: 950,
    total: 2850,
    status: 'dispatched',
    buyer: 'Fashion House Pune',
    date: '2024-01-18',
    deliveryDate: '2024-01-21'
  },
  {
    id: 'ORD004',
    product: 'Bamboo Basket Set',
    quantity: 8,
    price: 120,
    total: 960,
    status: 'sold',
    buyer: 'Home Decor Store',
    date: '2024-01-17',
    deliveryDate: '2024-01-19'
  },
  {
    id: 'ORD005',
    product: 'Metal Decorative Items',
    quantity: 4,
    price: 300,
    total: 1200,
    status: 'pending',
    buyer: 'Craft Collections',
    date: '2024-01-16',
    deliveryDate: '2024-01-23'
  }
];

const monthlyData = [
  { month: 'Jan', earnings: 45000, orders: 67 },
  { month: 'Dec', earnings: 38000, orders: 54 },
  { month: 'Nov', earnings: 42000, orders: 61 },
  { month: 'Oct', earnings: 35000, orders: 48 },
  { month: 'Sep', earnings: 40000, orders: 56 },
  { month: 'Aug', earnings: 32000, orders: 44 }
];

export function SalesTracking({ currentUser, onBack }: SalesTrackingProps) {
  const [selectedPeriod, setSelectedPeriod] = useState<'today' | 'thisWeek' | 'thisMonth'>('today');
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null);

  const currentData = salesData[selectedPeriod];
  const selectedOrderData = selectedOrder ? orders.find(o => o.id === selectedOrder) : null;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'sold': return 'bg-green-500';
      case 'dispatched': return 'bg-blue-500';
      case 'pending': return 'bg-yellow-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'sold': return '✅';
      case 'dispatched': return '🚚';
      case 'pending': return '⏳';
      default: return '❓';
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
          <div>
            <h1 className="text-2xl">Sales & Delivery Tracking</h1>
            <p className="text-purple-100">Monitor your business performance and track deliveries</p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-4">
        {/* Order Details Modal */}
        {selectedOrderData && (
          <Card className="mb-6 border-2 border-purple-200">
            <CardHeader className="bg-gradient-to-r from-purple-50 to-purple-100">
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl">Order Details - {selectedOrderData.id}</CardTitle>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => setSelectedOrder(null)}
                >
                  Close
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <h4 className="mb-3">Product Information</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Product:</span>
                        <span>{selectedOrderData.product}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Quantity:</span>
                        <span>{selectedOrderData.quantity} units</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Unit Price:</span>
                        <span>₹{selectedOrderData.price}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Total Amount:</span>
                        <span className="text-green-600">₹{selectedOrderData.total}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="mb-3">Buyer Information</h4>
                    <p>{selectedOrderData.buyer}</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="mb-3">Timeline</h4>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                        <div>
                          <p>Order Placed</p>
                          <p className="text-sm text-gray-600">{selectedOrderData.date}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <div className={`w-4 h-4 rounded-full ${
                          selectedOrderData.status === 'sold' || selectedOrderData.status === 'dispatched' 
                            ? 'bg-green-500' : 'bg-gray-300'
                        }`}></div>
                        <div>
                          <p>Processing</p>
                          <p className="text-sm text-gray-600">
                            {selectedOrderData.status === 'pending' ? 'In Progress' : 'Completed'}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <div className={`w-4 h-4 rounded-full ${
                          selectedOrderData.status === 'dispatched' || selectedOrderData.status === 'sold'
                            ? 'bg-green-500' : 'bg-gray-300'
                        }`}></div>
                        <div>
                          <p>Dispatched</p>
                          <p className="text-sm text-gray-600">
                            {selectedOrderData.status === 'dispatched' ? 'On the way' : 
                             selectedOrderData.status === 'sold' ? 'Delivered' : 'Pending'}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <div className={`w-4 h-4 rounded-full ${
                          selectedOrderData.status === 'sold' ? 'bg-green-500' : 'bg-gray-300'
                        }`}></div>
                        <div>
                          <p>Delivered</p>
                          <p className="text-sm text-gray-600">
                            Expected: {selectedOrderData.deliveryDate}
                          </p>
                        </div>
                      </div>
                    </div>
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
                <TrendingUp className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="text-purple-800">
                  <strong>Business Analytics:</strong> Track sales, stock levels, and pending deliveries 
                  to plan your production efficiently and maximize profits.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Period Selector */}
        <div className="flex gap-2 mb-6">
          {(['today', 'thisWeek', 'thisMonth'] as const).map((period) => (
            <Button
              key={period}
              variant={selectedPeriod === period ? "default" : "outline"}
              onClick={() => setSelectedPeriod(period)}
              className={selectedPeriod === period ? "bg-purple-600 hover:bg-purple-700" : ""}
            >
              {period === 'today' ? 'Today' : period === 'thisWeek' ? 'This Week' : 'This Month'}
            </Button>
          ))}
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <Card>
            <CardContent className="p-6 text-center">
              <DollarSign className="w-12 h-12 text-green-600 mx-auto mb-3" />
              <div className="text-3xl text-green-600 mb-2">₹{currentData.earnings.toLocaleString()}</div>
              <p className="text-gray-600">Earnings</p>
              <Badge variant="outline" className="mt-2 bg-green-50 text-green-700">
                +12% from last period
              </Badge>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6 text-center">
              <Package className="w-12 h-12 text-blue-600 mx-auto mb-3" />
              <div className="text-3xl text-blue-600 mb-2">{currentData.orders}</div>
              <p className="text-gray-600">Orders Completed</p>
              <Badge variant="outline" className="mt-2 bg-blue-50 text-blue-700">
                +8% from last period
              </Badge>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6 text-center">
              <TrendingUp className="w-12 h-12 text-purple-600 mx-auto mb-3" />
              <div className="text-3xl text-purple-600 mb-2">{currentData.products}</div>
              <p className="text-gray-600">Products Sold</p>
              <Badge variant="outline" className="mt-2 bg-purple-50 text-purple-700">
                +15% from last period
              </Badge>
            </CardContent>
          </Card>
        </div>

        {/* Monthly Trends */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Monthly Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {monthlyData.map((month, index) => (
                <div key={month.month} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                      <span className="text-purple-700">{month.month}</span>
                    </div>
                    <div>
                      <p className="text-lg">₹{month.earnings.toLocaleString()}</p>
                      <p className="text-sm text-gray-600">{month.orders} orders completed</p>
                    </div>
                  </div>
                  <Progress 
                    value={(month.earnings / 50000) * 100} 
                    className="w-24 h-2" 
                  />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Orders */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {orders.map((order) => (
                <Card 
                  key={order.id}
                  className="cursor-pointer transition-all duration-200 hover:shadow-md hover:border-purple-300"
                  onClick={() => setSelectedOrder(order.id)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="text-2xl">{getStatusIcon(order.status)}</div>
                        <div>
                          <h4>{order.product}</h4>
                          <p className="text-sm text-gray-600">
                            Order #{order.id} • {order.buyer}
                          </p>
                          <p className="text-sm text-gray-600">
                            {order.quantity} units × ₹{order.price}
                          </p>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <div className="text-xl text-green-600 mb-1">₹{order.total}</div>
                        <Badge 
                          className={`${getStatusColor(order.status)} text-white`}
                        >
                          {order.status}
                        </Badge>
                        <div className="flex items-center gap-1 mt-2">
                          <Eye className="w-3 h-3" />
                          <span className="text-xs text-gray-500">View Details</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Production Planning */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Production Insights</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="mb-3">Top Selling Products</h4>
                <div className="space-y-2">
                  <div className="flex justify-between items-center p-2 bg-green-50 rounded">
                    <span>Handwoven Cotton Scarf</span>
                    <Badge className="bg-green-500">45 sold</Badge>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-blue-50 rounded">
                    <span>Traditional Saree</span>
                    <Badge className="bg-blue-500">32 sold</Badge>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-purple-50 rounded">
                    <span>Clay Pottery Set</span>
                    <Badge className="bg-purple-500">28 sold</Badge>
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="mb-3">Stock Alerts</h4>
                <div className="space-y-2">
                  <div className="p-3 bg-red-50 border border-red-200 rounded">
                    <p className="text-red-800">⚠️ Cotton Thread - Low Stock</p>
                    <p className="text-sm text-red-600">Only 2 units remaining</p>
                  </div>
                  <div className="p-3 bg-yellow-50 border border-yellow-200 rounded">
                    <p className="text-yellow-800">📦 Clay Material - Reorder Soon</p>
                    <p className="text-sm text-yellow-600">5 units remaining</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}