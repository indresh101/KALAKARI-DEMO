import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { CurrentUser } from '../App';
import { ArrowLeft, Mic, MicOff, Play, Pause, Volume2, VolumeX, HelpCircle } from 'lucide-react';

interface VoiceGuideProps {
  currentUser: CurrentUser;
  onBack: () => void;
}

const voiceCommands = [
  {
    command: "Add new product",
    description: "Create a new product listing",
    example: "Say: 'Add new product'",
    category: "Products"
  },
  {
    command: "Check my sales",
    description: "View sales and earnings",
    example: "Say: 'Check my sales'",
    category: "Analytics"
  },
  {
    command: "Find transport",
    description: "Look for shared transport options",
    example: "Say: 'Find transport'",
    category: "Transport"
  },
  {
    command: "Call market",
    description: "Contact nearby markets",
    example: "Say: 'Call market'",
    category: "Markets"
  },
  {
    command: "Check orders",
    description: "View pending and recent orders",
    example: "Say: 'Check orders'",
    category: "Orders"
  },
  {
    command: "Help me",
    description: "Get voice assistance",
    example: "Say: 'Help me'",
    category: "Help"
  }
];

const tutorials = [
  {
    id: 1,
    title: "Getting Started",
    description: "Basic introduction to using the app",
    duration: "3 minutes",
    steps: [
      "Welcome to Rural Artisan Support App",
      "Navigate to the dashboard",
      "Understand the main features",
      "Set up your profile"
    ]
  },
  {
    id: 2,
    title: "Adding Products",
    description: "Learn how to list your products",
    duration: "4 minutes",
    steps: [
      "Open product booking section",
      "Click add new product",
      "Fill in product details",
      "Set base price and stock",
      "Submit your listing"
    ]
  },
  {
    id: 3,
    title: "Using Voice Commands",
    description: "Master voice control features",
    duration: "2 minutes",
    steps: [
      "Activate voice assistant",
      "Speak clear commands",
      "Follow voice prompts",
      "Complete tasks hands-free"
    ]
  },
  {
    id: 4,
    title: "Finding Markets",
    description: "Connect with local buyers",
    duration: "5 minutes",
    steps: [
      "View nearby markets",
      "Check market details",
      "Contact market owners",
      "Get directions to markets"
    ]
  }
];

export function VoiceGuide({ currentUser, onBack }: VoiceGuideProps) {
  const [isListening, setIsListening] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTutorial, setCurrentTutorial] = useState<number | null>(null);
  const [voiceText, setVoiceText] = useState('');

  const handleVoiceToggle = () => {
    setIsListening(!isListening);
    if (!isListening) {
      // Simulate voice recognition
      setVoiceText('Listening...');
      setTimeout(() => {
        const commands = ["Add new product", "Check my sales", "Find transport", "Help me"];
        const randomCommand = commands[Math.floor(Math.random() * commands.length)];
        setVoiceText(`You said: "${randomCommand}"`);
        handleVoiceCommand(randomCommand);
      }, 2000);
    } else {
      setVoiceText('');
    }
  };

  const handleVoiceCommand = (command: string) => {
    setTimeout(() => {
      setVoiceText(`Processing: "${command}"`);
      setTimeout(() => {
        setVoiceText(`Action completed: ${command}`);
        setIsListening(false);
      }, 1500);
    }, 1000);
  };

  const handlePlayTutorial = (tutorialId: number) => {
    setCurrentTutorial(tutorialId);
    setIsPlaying(true);
    
    // Simulate audio playback
    setTimeout(() => {
      setIsPlaying(false);
      setCurrentTutorial(null);
    }, 3000);
  };

  const selectedTutorial = currentTutorial ? tutorials.find(t => t.id === currentTutorial) : null;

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
            <h1 className="text-2xl">Voice & Help Guide</h1>
            <p className="text-purple-100">Audio assistance and step-by-step guides in your language</p>
          </div>
          <div className="flex items-center gap-2">
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => setIsMuted(!isMuted)}
              className="text-white hover:bg-white/10"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-4">
        {/* Voice Assistant */}
        <Card className="mb-6 border-2 border-purple-200">
          <CardHeader className="bg-gradient-to-r from-purple-50 to-purple-100">
            <CardTitle className="text-xl flex items-center gap-2">
              <Mic className="w-6 h-6 text-purple-600" />
              Voice Assistant
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="text-center">
              <div className="mb-6">
                <Button
                  onClick={handleVoiceToggle}
                  className={`w-24 h-24 rounded-full text-white ${
                    isListening 
                      ? 'bg-red-500 hover:bg-red-600 animate-pulse' 
                      : 'bg-purple-600 hover:bg-purple-700'
                  }`}
                >
                  {isListening ? <MicOff className="w-8 h-8" /> : <Mic className="w-8 h-8" />}
                </Button>
              </div>
              
              <div className="mb-4">
                {isListening ? (
                  <Badge className="bg-red-500 text-white animate-pulse">
                    Listening...
                  </Badge>
                ) : (
                  <Badge variant="outline" className="bg-purple-50 text-purple-700">
                    Tap to activate voice assistant
                  </Badge>
                )}
              </div>
              
              {voiceText && (
                <div className="p-4 bg-gray-50 rounded-lg mb-4">
                  <p className="text-gray-700">{voiceText}</p>
                </div>
              )}
              
              <div className="text-sm text-gray-600">
                <p className="mb-2">💡 <strong>Voice Guide Benefits:</strong></p>
                <p>Voice assistant guides you through key tasks with step-by-step audio and text instructions. Perfect when your hands are busy with crafting work!</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tutorial Player */}
        {selectedTutorial && (
          <Card className="mb-6 border-2 border-green-200">
            <CardHeader className="bg-gradient-to-r from-green-50 to-green-100">
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl">
                  Now Playing: {selectedTutorial.title}
                </CardTitle>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => {
                    setCurrentTutorial(null);
                    setIsPlaying(false);
                  }}
                >
                  Stop
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="flex items-center gap-4 mb-4">
                <Button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="bg-green-600 hover:bg-green-700"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </Button>
                <div className="flex-1">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`bg-green-600 h-2 rounded-full transition-all duration-1000 ${
                        isPlaying ? 'w-3/4' : 'w-1/4'
                      }`}
                    ></div>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">
                    {isPlaying ? 'Playing...' : 'Paused'} • {selectedTutorial.duration}
                  </p>
                </div>
              </div>
              
              <div className="space-y-2">
                <h4 className="mb-2">Tutorial Steps:</h4>
                {selectedTutorial.steps.map((step, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-sm ${
                      isPlaying && index < 2 ? 'bg-green-600 text-white' : 'bg-gray-200'
                    }`}>
                      {index + 1}
                    </div>
                    <span className={`text-sm ${isPlaying && index < 2 ? 'text-green-700' : 'text-gray-600'}`}>
                      {step}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Voice Commands */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Mic className="w-5 h-5 text-purple-600" />
                  Voice Commands
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {voiceCommands.map((cmd, index) => (
                    <Card key={index} className="p-4 hover:shadow-md transition-shadow">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h4 className="text-sm">"{cmd.command}"</h4>
                            <Badge variant="outline" className="text-xs">
                              {cmd.category}
                            </Badge>
                          </div>
                          <p className="text-xs text-gray-600 mb-2">{cmd.description}</p>
                          <p className="text-xs text-purple-600">{cmd.example}</p>
                        </div>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handleVoiceCommand(cmd.command)}
                          className="ml-2"
                        >
                          <Play className="w-3 h-3" />
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Audio Tutorials */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-green-600" />
                  Audio Tutorials
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {tutorials.map((tutorial) => (
                    <Card key={tutorial.id} className="p-4 hover:shadow-md transition-shadow">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="mb-2">{tutorial.title}</h4>
                          <p className="text-sm text-gray-600 mb-2">{tutorial.description}</p>
                          <Badge variant="outline" className="text-xs bg-blue-50 text-blue-700">
                            {tutorial.duration}
                          </Badge>
                        </div>
                        <Button 
                          size="sm"
                          onClick={() => handlePlayTutorial(tutorial.id)}
                          disabled={isPlaying && currentTutorial === tutorial.id}
                          className="ml-2 bg-green-600 hover:bg-green-700"
                        >
                          {isPlaying && currentTutorial === tutorial.id ? (
                            <Pause className="w-3 h-3" />
                          ) : (
                            <Play className="w-3 h-3" />
                          )}
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Language Support */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Multi-language Support</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-blue-50 rounded-lg text-center">
                <div className="text-2xl mb-2">🇬🇧</div>
                <h4 className="text-blue-800">English</h4>
                <p className="text-sm text-blue-600">Voice commands and tutorials</p>
                <Button size="sm" variant="outline" className="mt-2">
                  Try Demo
                </Button>
              </div>
              
              <div className="p-4 bg-orange-50 rounded-lg text-center">
                <div className="text-2xl mb-2">🇮🇳</div>
                <h4 className="text-orange-800">मराठी (Marathi)</h4>
                <p className="text-sm text-orange-600">आवाज आदेश आणि मार्गदर्शन</p>
                <Button size="sm" variant="outline" className="mt-2">
                  डेमो वापरून पहा
                </Button>
              </div>
              
              <div className="p-4 bg-green-50 rounded-lg text-center">
                <div className="text-2xl mb-2">🇮🇳</div>
                <h4 className="text-green-800">हिंदी (Hindi)</h4>
                <p className="text-sm text-green-600">वॉयस कमांड और गाइड</p>
                <Button size="sm" variant="outline" className="mt-2">
                  डेमो आज़माएं
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Help Topics */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Frequently Asked Questions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 border rounded-lg">
                <h4 className="mb-2">How do I add a new product?</h4>
                <p className="text-sm text-gray-600 mb-2">
                  You can say "Add new product" or navigate to the Product Booking section and click the "Add Product" button.
                </p>
                <Button size="sm" variant="outline" onClick={() => handleVoiceCommand("Add new product")}>
                  <Play className="w-3 h-3 mr-1" />
                  Voice Demo
                </Button>
              </div>
              
              <div className="p-4 border rounded-lg">
                <h4 className="mb-2">How do I check my earnings?</h4>
                <p className="text-sm text-gray-600 mb-2">
                  Say "Check my sales" or visit the Sales & Delivery Tracking section from the dashboard.
                </p>
                <Button size="sm" variant="outline" onClick={() => handleVoiceCommand("Check my sales")}>
                  <Play className="w-3 h-3 mr-1" />
                  Voice Demo
                </Button>
              </div>
              
              <div className="p-4 border rounded-lg">
                <h4 className="mb-2">How does voice recognition work offline?</h4>
                <p className="text-sm text-gray-600 mb-2">
                  Basic voice commands work offline. Advanced features sync when you're back online.
                </p>
                <Badge variant="outline" className="bg-green-50 text-green-700">
                  Offline Compatible
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}