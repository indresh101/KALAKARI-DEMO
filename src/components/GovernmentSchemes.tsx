import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { CurrentUser } from '../App';
import { ArrowLeft, FileText, CheckCircle, AlertCircle, ExternalLink, Calendar } from 'lucide-react';

interface GovernmentSchemesProps {
  currentUser: CurrentUser;
  onBack: () => void;
}

const schemes = [
  {
    id: 1,
    name: 'Handloom Subsidy Program',
    type: 'Subsidy',
    amount: 50000,
    description: 'Financial assistance for traditional handloom artisans to modernize equipment and increase production.',
    eligibility: ['Must be a registered handloom artisan', 'Minimum 2 years experience', 'Valid trade certificate'],
    documents: ['Trade Registration', 'Income Certificate', 'Bank Account Details', 'Aadhaar Card'],
    deadline: '2024-03-31',
    status: 'eligible',
    applicationSteps: [
      'Register on official portal',
      'Upload required documents',
      'Submit application form',
      'Wait for verification',
      'Receive approval'
    ],
    benefits: ['₹50,000 direct transfer', 'Training programs', 'Market linkage support'],
    contact: {
      office: 'District Handloom Office',
      phone: '1800-123-4567',
      email: 'handloom@gov.in'
    }
  },
  {
    id: 2,
    name: 'Small Enterprise Development Loan',
    type: 'Loan',
    amount: 100000,
    description: 'Low-interest loans for artisans to expand their business and purchase equipment.',
    eligibility: ['Business registration required', 'Good credit score', 'Collateral may be needed'],
    documents: ['Business Registration', 'Financial Statements', 'Project Report', 'Collateral Documents'],
    deadline: '2024-06-30',
    status: 'not_eligible',
    applicationSteps: [
      'Prepare business plan',
      'Arrange collateral documents',
      'Apply through bank',
      'Interview with loan committee',
      'Loan disbursement'
    ],
    benefits: ['Up to ₹1,00,000 loan', '6% interest rate', '5-year repayment period'],
    contact: {
      office: 'Lead Bank Office',
      phone: '1800-234-5678',
      email: 'loans@leadbank.in'
    }
  },
  {
    id: 3,
    name: 'Artisan Skill Development Scheme',
    type: 'Training',
    amount: 15000,
    description: 'Free training programs with stipend for learning new skills and modern techniques.',
    eligibility: ['Age 18-45 years', 'Basic literacy required', 'Commitment to complete course'],
    documents: ['Age Proof', 'Education Certificate', 'Aadhaar Card', 'Bank Account'],
    deadline: '2024-04-15',
    status: 'eligible',
    applicationSteps: [
      'Choose training center',
      'Register for course',
      'Attend orientation',
      'Complete training',
      'Receive certificate'
    ],
    benefits: ['Free training', '₹15,000 stipend', 'Tool kit provided', 'Job placement assistance'],
    contact: {
      office: 'Skill Development Center',
      phone: '1800-345-6789',
      email: 'training@skilldev.gov.in'
    }
  },
  {
    id: 4,
    name: 'Women Artisan Empowerment Fund',
    type: 'Grant',
    amount: 25000,
    description: 'Special grants for women artisans to start or expand their craft business.',
    eligibility: ['Female artisan', 'Age 21-50 years', 'Valid craft skill certificate'],
    documents: ['Gender Certificate', 'Skill Certificate', 'Business Plan', 'Bank Account'],
    deadline: '2024-05-20',
    status: 'eligible',
    applicationSteps: [
      'Submit business proposal',
      'Attend interview',
      'Business plan approval',
      'Grant disbursement',
      'Progress monitoring'
    ],
    benefits: ['₹25,000 grant', 'Business mentoring', 'Marketing support', 'Exhibition participation'],
    contact: {
      office: 'Women Development Office',
      phone: '1800-456-7890',
      email: 'women@empowerment.gov.in'
    }
  }
];

export function GovernmentSchemes({ currentUser, onBack }: GovernmentSchemesProps) {
  const [selectedScheme, setSelectedScheme] = useState<number | null>(null);
  const [showApplication, setShowApplication] = useState(false);
  const [applicationData, setApplicationData] = useState({
    name: currentUser?.name || '',
    phone: '',
    address: '',
    experience: '',
    trade: ''
  });

  const selectedSchemeData = selectedScheme ? schemes.find(s => s.id === selectedScheme) : null;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'eligible': return 'bg-green-500';
      case 'not_eligible': return 'bg-red-500';
      case 'pending': return 'bg-yellow-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'eligible': return <CheckCircle className="w-4 h-4" />;
      case 'not_eligible': return <AlertCircle className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  const handleApply = () => {
    if (selectedSchemeData) {
      alert(`Application submitted for ${selectedSchemeData.name}!\nYou will receive confirmation within 3-5 working days.`);
      setShowApplication(false);
      setApplicationData({ name: currentUser?.name || '', phone: '', address: '', experience: '', trade: '' });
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
            <h1 className="text-2xl">Government Schemes Info</h1>
            <p className="text-purple-100">Learn about subsidies, loans, and training programs relevant to your trade</p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-4">
        {/* Scheme Details Modal */}
        {selectedSchemeData && (
          <Card className="mb-6 border-2 border-purple-200">
            <CardHeader className="bg-gradient-to-r from-purple-50 to-purple-100">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-xl flex items-center gap-2">
                    {selectedSchemeData.name}
                    <Badge className={getStatusColor(selectedSchemeData.status)}>
                      {selectedSchemeData.status === 'eligible' ? 'Eligible' : 'Not Eligible'}
                    </Badge>
                  </CardTitle>
                  <p className="text-gray-600">{selectedSchemeData.type} • ₹{selectedSchemeData.amount.toLocaleString()}</p>
                </div>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => setSelectedScheme(null)}
                >
                  Close
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <h4 className="mb-3">Description</h4>
                    <p className="text-gray-700">{selectedSchemeData.description}</p>
                  </div>
                  
                  <div>
                    <h4 className="mb-3">Eligibility Criteria</h4>
                    <ul className="space-y-2">
                      {selectedSchemeData.eligibility.map((criterion, index) => (
                        <li key={index} className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span className="text-sm">{criterion}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="mb-3">Required Documents</h4>
                    <div className="space-y-2">
                      {selectedSchemeData.documents.map((doc, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <FileText className="w-4 h-4 text-purple-600" />
                          <span className="text-sm">{doc}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="mb-3">Benefits</h4>
                    <ul className="space-y-2">
                      {selectedSchemeData.benefits.map((benefit, index) => (
                        <li key={index} className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span className="text-sm">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="mb-3">Application Process</h4>
                    <div className="space-y-3">
                      {selectedSchemeData.applicationSteps.map((step, index) => (
                        <div key={index} className="flex items-center gap-3">
                          <div className="w-6 h-6 bg-purple-600 text-white rounded-full flex items-center justify-center text-sm">
                            {index + 1}
                          </div>
                          <span className="text-sm">{step}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h4 className="mb-3 text-blue-800">Contact Information</h4>
                    <div className="space-y-2 text-sm">
                      <p><strong>Office:</strong> {selectedSchemeData.contact.office}</p>
                      <p><strong>Phone:</strong> {selectedSchemeData.contact.phone}</p>
                      <p><strong>Email:</strong> {selectedSchemeData.contact.email}</p>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-red-50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Calendar className="w-4 h-4 text-red-600" />
                      <h4 className="text-red-800">Application Deadline</h4>
                    </div>
                    <p className="text-red-700">{selectedSchemeData.deadline}</p>
                  </div>
                  
                  {selectedSchemeData.status === 'eligible' && (
                    <Button 
                      onClick={() => setShowApplication(true)}
                      className="w-full bg-green-600 hover:bg-green-700"
                    >
                      Apply Now
                    </Button>
                  )}
                  
                  <Button 
                    variant="outline"
                    onClick={() => alert('Opening official website...')}
                    className="w-full"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Official Website
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Application Form Modal */}
        {showApplication && selectedSchemeData && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <Card className="w-full max-w-md max-h-[90vh] overflow-y-auto">
              <CardHeader>
                <CardTitle>Apply for {selectedSchemeData.name}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="name">Full Name</Label>
                  <Input 
                    id="name"
                    value={applicationData.name}
                    onChange={(e) => setApplicationData({ ...applicationData, name: e.target.value })}
                  />
                </div>
                
                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input 
                    id="phone"
                    value={applicationData.phone}
                    onChange={(e) => setApplicationData({ ...applicationData, phone: e.target.value })}
                    placeholder="Enter your phone number"
                  />
                </div>
                
                <div>
                  <Label htmlFor="address">Address</Label>
                  <Input 
                    id="address"
                    value={applicationData.address}
                    onChange={(e) => setApplicationData({ ...applicationData, address: e.target.value })}
                    placeholder="Enter your address"
                  />
                </div>
                
                <div>
                  <Label htmlFor="experience">Years of Experience</Label>
                  <Input 
                    id="experience"
                    value={applicationData.experience}
                    onChange={(e) => setApplicationData({ ...applicationData, experience: e.target.value })}
                    placeholder="Enter years of experience"
                  />
                </div>
                
                <div>
                  <Label htmlFor="trade">Trade/Craft Type</Label>
                  <Input 
                    id="trade"
                    value={applicationData.trade}
                    onChange={(e) => setApplicationData({ ...applicationData, trade: e.target.value })}
                    placeholder="e.g., Handloom, Pottery, Metalwork"
                  />
                </div>
                
                <div className="p-3 bg-yellow-50 rounded-lg">
                  <p className="text-sm text-yellow-800">
                    📋 Please ensure all information is accurate. You'll need to upload documents after submission.
                  </p>
                </div>
                
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    onClick={() => setShowApplication(false)}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button 
                    onClick={handleApply}
                    disabled={!applicationData.name || !applicationData.phone}
                    className="flex-1 bg-green-600 hover:bg-green-700"
                  >
                    Submit Application
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Info Banner */}
        <Card className="mb-6 bg-purple-50 border-purple-200">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                <FileText className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="text-purple-800">
                  <strong>Government Support:</strong> Access subsidies, loans, and training programs 
                  designed to support rural artisans. Pre-filled applications based on your profile.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card className="text-center p-4">
            <div className="text-2xl text-green-600 mb-2">3</div>
            <p className="text-sm text-gray-600">Eligible Schemes</p>
          </Card>
          <Card className="text-center p-4">
            <div className="text-2xl text-blue-600 mb-2">₹1.9L</div>
            <p className="text-sm text-gray-600">Total Benefits</p>
          </Card>
          <Card className="text-center p-4">
            <div className="text-2xl text-orange-600 mb-2">45</div>
            <p className="text-sm text-gray-600">Days Left</p>
          </Card>
          <Card className="text-center p-4">
            <div className="text-2xl text-purple-600 mb-2">2</div>
            <p className="text-sm text-gray-600">Applications</p>
          </Card>
        </div>

        {/* Schemes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {schemes.map((scheme) => (
            <Card 
              key={scheme.id}
              className="cursor-pointer transition-all duration-200 hover:shadow-lg hover:scale-105"
              onClick={() => setSelectedScheme(scheme.id)}
            >
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="bg-blue-50 text-blue-700">
                    {scheme.type}
                  </Badge>
                  <div className="flex items-center gap-1">
                    {getStatusIcon(scheme.status)}
                    <Badge className={getStatusColor(scheme.status)}>
                      {scheme.status === 'eligible' ? 'Eligible' : 'Not Eligible'}
                    </Badge>
                  </div>
                </div>
                <CardTitle className="text-lg">{scheme.name}</CardTitle>
                <div className="text-2xl text-green-600">₹{scheme.amount.toLocaleString()}</div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4 text-sm">{scheme.description}</p>
                
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Application Deadline</span>
                      <span>{scheme.deadline}</span>
                    </div>
                    <Progress value={75} className="h-2" />
                  </div>
                  
                  <div className="flex justify-between text-sm">
                    <span>Documents Required:</span>
                    <span>{scheme.documents.length} items</span>
                  </div>
                  
                  <div className="pt-2 border-t">
                    <p className="text-xs text-gray-600 mb-2">Key Benefits:</p>
                    <div className="flex flex-wrap gap-1">
                      {scheme.benefits.slice(0, 2).map((benefit, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {benefit.length > 20 ? benefit.slice(0, 20) + '...' : benefit}
                        </Badge>
                      ))}
                      {scheme.benefits.length > 2 && (
                        <Badge variant="outline" className="text-xs">
                          +{scheme.benefits.length - 2} more
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Application Status */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Your Applications</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200">
                <div>
                  <h4 className="text-green-800">Handloom Subsidy Program</h4>
                  <p className="text-sm text-green-600">Application submitted - Under review</p>
                </div>
                <Badge className="bg-green-500">In Progress</Badge>
              </div>
              
              <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div>
                  <h4 className="text-blue-800">Artisan Skill Development Scheme</h4>
                  <p className="text-sm text-blue-600">Training starts next month</p>
                </div>
                <Badge className="bg-blue-500">Approved</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}