import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { CurrentUser, Screen } from '../App';
import { 
  Package, 
  MapPin, 
  Truck, 
  ShoppingBag, 
  TrendingUp, 
  Users, 
  FileText, 
  Mic,
  Bell,
  LogOut,
  Globe
} from 'lucide-react';

interface DashboardProps {
  currentUser: CurrentUser;
  onNavigate: (screen: Screen) => void;
  onLogout: () => void;
  language: 'en' | 'mr' | 'hi';
  onLanguageChange: (lang: 'en' | 'mr' | 'hi') => void;
}

const roleNotifications = {
  artisan: [
    'New bid ₹250 received for Handwoven Scarf',
    'Vehicle #12 ready for pickup',
    'Low stock alert: Cotton Thread'
  ],
  buyer: [
    'Your bid of ₹250 is leading for Cotton Scarf',
    'Vehicle #12 arrives at 10 AM with your order',
    'New artisan products available nearby',
    'Order #123 dispatched - tracking available'
  ],
  driver: [
    'Pickup assigned: 2 products from Village Hub',
    'Route optimized: 3 stops today',
    'Payment received: ₹600',
    'New pickup request from Monish'
  ]
};

const roleFeatureCards = {
  artisan: [
    {
      id: 'products',
      title: 'Smart Product Booking',
      description: 'Manage your product listings and bids',
      icon: Package,
      color: 'bg-blue-500',
      notification: '2 new bids'
    },
    {
      id: 'markets',
      title: 'Nearby Markets',
      description: 'Connect with local buyers',
      icon: MapPin,
      color: 'bg-green-500',
      notification: '3 markets nearby'
    },
    {
      id: 'transport',
      title: 'Transport & Cost Sharing',
      description: 'Share delivery costs with others',
      icon: Truck,
      color: 'bg-orange-500',
      notification: 'Save ₹300 today'
    },
    {
      id: 'store',
      title: 'Production Support Store',
      description: 'Tools and materials for your craft',
      icon: ShoppingBag,
      color: 'bg-purple-500',
      notification: 'New arrivals'
    },
    {
      id: 'sales',
      title: 'Sales & Delivery Tracking',
      description: 'Monitor your business performance',
      icon: TrendingUp,
      color: 'bg-pink-500',
      notification: '₹2,500 earned today'
    },
    {
      id: 'community',
      title: 'Community & Price Discovery',
      description: 'Connect with other artisans',
      icon: Users,
      color: 'bg-cyan-500',
      notification: '5 new messages'
    },
    {
      id: 'schemes',
      title: 'Government Schemes',
      description: 'Subsidies and loan information',
      icon: FileText,
      color: 'bg-indigo-500',
      notification: 'You\'re eligible!'
    },
    {
      id: 'voice',
      title: 'Voice & Help Guide',
      description: 'Audio assistance in your language',
      icon: Mic,
      color: 'bg-red-500',
      notification: 'Try voice commands'
    }
  ],
  buyer: [
    {
      id: 'products',
      title: 'Browse Products',
      description: 'Discover authentic handmade items',
      icon: Package,
      color: 'bg-blue-500',
      notification: '12 new products'
    },
    {
      id: 'markets',
      title: 'Market Directory',
      description: 'Find artisans and suppliers',
      icon: MapPin,
      color: 'bg-green-500',
      notification: '5 verified suppliers'
    },
    {
      id: 'transport',
      title: 'Order Tracking',
      description: 'Track your deliveries',
      icon: Truck,
      color: 'bg-orange-500',
      notification: '3 orders in transit'
    },
    {
      id: 'community',
      title: 'Artisan Network',
      description: 'Connect with producers',
      icon: Users,
      color: 'bg-cyan-500',
      notification: '8 recommendations'
    },
    {
      id: 'schemes',
      title: 'Bulk Purchase Benefits',
      description: 'Special offers and discounts',
      icon: FileText,
      color: 'bg-indigo-500',
      notification: '15% bulk discount'
    },
    {
      id: 'voice',
      title: 'Voice Search',
      description: 'Find products by voice',
      icon: Mic,
      color: 'bg-red-500',
      notification: 'Try voice search'
    }
  ],
  driver: [
    {
      id: 'transport',
      title: 'Vehicle Management',
      description: 'Manage routes and bookings',
      icon: Truck,
      color: 'bg-orange-500',
      notification: '6 active routes'
    },
    {
      id: 'products',
      title: 'Pickup Scheduler',
      description: 'View products ready for pickup',
      icon: Package,
      color: 'bg-blue-500',
      notification: '4 pending pickups'
    },
    {
      id: 'markets',
      title: 'Delivery Points',
      description: 'Navigate to markets efficiently',
      icon: MapPin,
      color: 'bg-green-500',
      notification: 'Route optimized'
    },
    {
      id: 'sales',
      title: 'Earnings Dashboard',
      description: 'Track your transport income',
      icon: TrendingUp,
      color: 'bg-pink-500',
      notification: '₹1,350 today'
    },
    {
      id: 'community',
      title: 'Driver Network',
      description: 'Connect with other drivers',
      icon: Users,
      color: 'bg-cyan-500',
      notification: '3 route sharing'
    },
    {
      id: 'voice',
      title: 'Voice Navigation',
      description: 'Hands-free route updates',
      icon: Mic,
      color: 'bg-red-500',
      notification: 'Navigation ready'
    }
  ]
};

const roleStats = {
  artisan: [
    { label: "Today's Earnings", value: "₹2,500", color: "text-green-600" },
    { label: "Active Orders", value: "15", color: "text-blue-600" },
    { label: "Products Listed", value: "8", color: "text-purple-600" }
  ],
  buyer: [
    { label: "Active Bids", value: "6", color: "text-green-600" },
    { label: "Orders Pending", value: "3", color: "text-blue-600" },
    { label: "Saved Products", value: "24", color: "text-purple-600" }
  ],
  driver: [
    { label: "Today's Earnings", value: "₹1,350", color: "text-green-600" },
    { label: "Active Routes", value: "4", color: "text-blue-600" },
    { label: "Deliveries", value: "12", color: "text-purple-600" }
  ]
};

export function Dashboard({ currentUser, onNavigate, onLogout, language, onLanguageChange }: DashboardProps) {
  if (!currentUser) return null;

  const notifications = roleNotifications[currentUser.role] || [];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-purple-700 text-white p-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl">Rural Artisan Support</h1>
            <p className="text-purple-100">Welcome back, {currentUser.name}</p>
          </div>
          
          <div className="flex items-center gap-4">
            <Select value={language} onValueChange={onLanguageChange}>
              <SelectTrigger className="w-32 bg-white/10 border-white/20 text-white">
                <Globe className="w-4 h-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="mr">मराठी</SelectItem>
                <SelectItem value="hi">हिंदी</SelectItem>
              </SelectContent>
            </Select>
            
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={onLogout}
              className="text-white hover:bg-white/10"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-4">
        {/* Notifications */}
        <Card className="mb-6 border-l-4 border-l-purple-500">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <Bell className="w-5 h-5 text-purple-600" />
              <CardTitle className="text-lg">Recent Notifications</CardTitle>
              <Badge variant="secondary" className="bg-purple-100 text-purple-700">
                {notifications.length}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {notifications.map((notification, index) => (
                <div key={index} className="p-3 bg-purple-50 rounded-lg border border-purple-100">
                  <p className="text-purple-800">{notification}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {roleFeatureCards[currentUser.role].map((feature) => {
            const IconComponent = feature.icon;
            return (
              <Card 
                key={feature.id}
                className="cursor-pointer transition-all duration-200 hover:shadow-lg hover:scale-105 hover:border-purple-300"
                onClick={() => onNavigate(feature.id as Screen)}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className={`w-12 h-12 rounded-lg ${feature.color} flex items-center justify-center`}>
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    {feature.notification && (
                      <Badge variant="secondary" className="bg-purple-100 text-purple-700 text-xs">
                        New
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-3">{feature.description}</p>
                  {feature.notification && (
                    <div className="p-2 bg-gray-50 rounded text-sm text-gray-700">
                      💡 {feature.notification}
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          {roleStats[currentUser.role].map((stat) => (
            <Card>
              <CardContent className="p-6 text-center">
                <div className="text-3xl" style={{ color: stat.color }}>{stat.value}</div>
                <p className="text-gray-600">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Offline Indicator */}
        <div className="mt-6 text-center">
          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
            ✅ Online - All features available
          </Badge>
          <p className="text-sm text-gray-500 mt-2">
            App works offline and syncs automatically when connected
          </p>
        </div>
      </div>
    </div>
  );
}