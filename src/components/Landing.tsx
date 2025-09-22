import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { UserRole, CurrentUser } from '../App';

interface LandingProps {
  onLogin: (user: CurrentUser) => void;
  language: 'en' | 'mr' | 'hi';
}

const demoUsers = {
  artisan: { name: 'Monish', role: 'artisan' as UserRole },
  buyer: { name: 'Shashank Traders', role: 'buyer' as UserRole },
  driver: { name: 'Akshat Transport', role: 'driver' as UserRole },
};

export function Landing({ onLogin, language }: LandingProps) {
  const [selectedRole, setSelectedRole] = useState<UserRole>(null);
  const [showPinEntry, setShowPinEntry] = useState(false);
  const [pin, setPin] = useState('');

  const handleRoleSelect = (role: UserRole) => {
    setSelectedRole(role);
    setShowPinEntry(true);
  };

  const handlePinEntry = (digit: string) => {
    if (pin.length < 4) {
      setPin(pin + digit);
    }
  };

  const handlePinSubmit = () => {
    if (pin.length === 4 && selectedRole) {
      onLogin(demoUsers[selectedRole]);
    }
  };

  const clearPin = () => {
    setPin('');
  };

  const handleBack = () => {
    setShowPinEntry(false);
    setSelectedRole(null);
    setPin('');
  };

  if (showPinEntry) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 via-purple-700 to-purple-800 flex items-center justify-center p-4">
        <Card className="w-full max-w-md shadow-xl">
          <CardHeader className="text-center bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-t-lg">
            <CardTitle className="text-xl">Enter PIN</CardTitle>
            <p className="text-purple-100">Welcome, {demoUsers[selectedRole!].name}</p>
          </CardHeader>
          <CardContent className="p-6">
            <div className="text-center mb-6">
              <div className="flex justify-center gap-2 mb-4">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className={`w-4 h-4 rounded-full border-2 ${
                      pin.length >= i ? 'bg-purple-600 border-purple-600' : 'border-gray-300'
                    }`}
                  />
                ))}
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-3 mb-4">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, ''].map((num, index) => (
                <Button
                  key={index}
                  variant={num === '' ? 'ghost' : 'outline'}
                  className={`h-12 ${num !== '' ? 'hover:bg-purple-50' : ''}`}
                  onClick={() => num !== '' && handlePinEntry(num.toString())}
                  disabled={num === ''}
                >
                  {num}
                </Button>
              ))}
            </div>
            
            <div className="flex gap-2">
              <Button variant="outline" onClick={handleBack} className="flex-1">
                Back
              </Button>
              <Button variant="outline" onClick={clearPin} className="flex-1">
                Clear
              </Button>
              <Button 
                onClick={handlePinSubmit} 
                disabled={pin.length !== 4}
                className="flex-1 bg-purple-600 hover:bg-purple-700"
              >
                Enter
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-purple-700 to-purple-800 flex flex-col items-center justify-center p-4">
      {/* App Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl text-white mb-2">Rural Artisan Support App</h1>
        <p className="text-purple-100 text-lg">Empowering Rural Entrepreneurs in Maharashtra</p>
      </div>

      {/* Role Selection */}
      <Card className="w-full max-w-md shadow-xl">
        <CardHeader className="text-center bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-t-lg">
          <CardTitle className="text-xl">Select Your Role</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-4">
            {Object.entries(demoUsers).map(([key, user]) => (
              <Card 
                key={key}
                className="cursor-pointer transition-all duration-200 hover:shadow-lg hover:scale-105 border-2 hover:border-purple-300"
                onClick={() => handleRoleSelect(user.role)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center space-x-3">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white ${
                      key === 'artisan' ? 'bg-blue-500' : 
                      key === 'buyer' ? 'bg-green-500' : 'bg-orange-500'
                    }`}>
                      {key === 'artisan' ? '🎨' : key === 'buyer' ? '🛒' : '🚚'}
                    </div>
                    <div>
                      <h3 className="capitalize">{key}</h3>
                      <p className="text-gray-600">{user.name}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
      
      <p className="text-purple-200 mt-4 text-center">
        Demo Mode - Select any role to continue
      </p>
    </div>
  );
}