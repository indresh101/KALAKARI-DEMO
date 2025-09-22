import React, { useState } from 'react';
import { Landing } from './components/Landing';
import { Dashboard } from './components/Dashboard';
import { ProductBooking } from './components/ProductBooking';
import { NearbyMarkets } from './components/NearbyMarkets';
import { TransportSharing } from './components/TransportSharing';
import { ProductionStore } from './components/ProductionStore';
import { SalesTracking } from './components/SalesTracking';
import { Community } from './components/Community';
import { GovernmentSchemes } from './components/GovernmentSchemes';
import { VoiceGuide } from './components/VoiceGuide';

export type UserRole = 'artisan' | 'buyer' | 'driver' | null;
export type CurrentUser = {
  name: string;
  role: UserRole;
} | null;

export type Screen = 'landing' | 'dashboard' | 'products' | 'markets' | 'transport' | 'store' | 'sales' | 'community' | 'schemes' | 'voice';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('landing');
  const [currentUser, setCurrentUser] = useState<CurrentUser>(null);
  const [language, setLanguage] = useState<'en' | 'mr' | 'hi'>('en');

  const handleLogin = (user: CurrentUser) => {
    setCurrentUser(user);
    setCurrentScreen('dashboard');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentScreen('landing');
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'landing':
        return <Landing onLogin={handleLogin} language={language} />;
      case 'dashboard':
        return (
          <Dashboard 
            currentUser={currentUser} 
            onNavigate={setCurrentScreen}
            onLogout={handleLogout}
            language={language}
            onLanguageChange={setLanguage}
          />
        );
      case 'products':
        return <ProductBooking currentUser={currentUser} onBack={() => setCurrentScreen('dashboard')} />;
      case 'markets':
        return <NearbyMarkets currentUser={currentUser} onBack={() => setCurrentScreen('dashboard')} />;
      case 'transport':
        return <TransportSharing currentUser={currentUser} onBack={() => setCurrentScreen('dashboard')} />;
      case 'store':
        return <ProductionStore currentUser={currentUser} onBack={() => setCurrentScreen('dashboard')} />;
      case 'sales':
        return <SalesTracking currentUser={currentUser} onBack={() => setCurrentScreen('dashboard')} />;
      case 'community':
        return <Community currentUser={currentUser} onBack={() => setCurrentScreen('dashboard')} />;
      case 'schemes':
        return <GovernmentSchemes currentUser={currentUser} onBack={() => setCurrentScreen('dashboard')} />;
      case 'voice':
        return <VoiceGuide currentUser={currentUser} onBack={() => setCurrentScreen('dashboard')} />;
      default:
        return <Dashboard currentUser={currentUser} onNavigate={setCurrentScreen} onLogout={handleLogout} language={language} onLanguageChange={setLanguage} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {renderScreen()}
    </div>
  );
}