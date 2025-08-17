import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BloodRequestForm } from "@/components/BloodRequestForm";
import { DonorRegistration } from "@/components/DonorRegistration";
import { BloodRequests } from "@/components/BloodRequests";
import { Heart, Shield, Award, Users, Menu, X, Play, Brain, Building2, MapPin, UserPlus, LogIn, Droplets, Star, Globe, Target, ExternalLink, CreditCard, Smartphone } from "lucide-react";
import { BloodAvailabilityDashboard } from "@/components/BloodAvailablilityDashboard";
import { HospitalDirectory } from "@/components/HospitalDirectory";
import { DonorProfile } from "@/components/DonorProfile";
import { Footer } from "@/components/Footer";
import { BloodDonationAwareness } from "@/components/BloodDonationAwareness";
import { DonorChatbot } from "@/components/DonorChatbot";
import { DonorMatchingSystem } from "@/components/DonorMatchingSystem";
import { LocationMap } from "@/components/LocationMap";

import { DonorFlowChart } from "@/components/DonorFlowChart";
import { HealthDashboard } from "@/components/HealthDashboard";

const Index = () => {
  const navigate = useNavigate();
  const { user, loading, signOut } = useAuth();
  const [activeTab, setActiveTab] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [animatedStats, setAnimatedStats] = useState({
    lives: 0,
    donors: 0,
    bloodbanks: 0,
    hospitals: 0
  });

  const finalStats = {
    lives: 1247,
    donors: 3456,
    bloodbanks: 89,
    hospitals: 156
  };

  useEffect(() => {
    const duration = 2000;
    const interval = 50;
    const steps = duration / interval;
    
    const increments = {
      lives: finalStats.lives / steps,
      donors: finalStats.donors / steps,
      bloodbanks: finalStats.bloodbanks / steps,
      hospitals: finalStats.hospitals / steps
    };

    let currentStep = 0;
    const timer = setInterval(() => {
      if (currentStep < steps) {
        setAnimatedStats({
          lives: Math.floor(increments.lives * currentStep),
          donors: Math.floor(increments.donors * currentStep),
          bloodbanks: Math.floor(increments.bloodbanks * currentStep),
          hospitals: Math.floor(increments.hospitals * currentStep)
        });
        currentStep++;
      } else {
        setAnimatedStats(finalStats);
        clearInterval(timer);
      }
    }, interval);

    return () => clearInterval(timer);
  }, []);

  // Core healthcare navigation items
  const mainNavigationItems = [
    { id: "home", label: "Home" },
    { id: "request-blood", label: "Request Blood" },
    { id: "donate", label: "Become Donor" },
    { id: "availability", label: "Blood Banks" },
    { id: "hospitals", label: "Hospitals" },
    ...(user ? [{ id: "health-dashboard", label: "Health Dashboard" }] : [])
  ];

  const handleAuth = (mode: "login" | "signup") => {
    navigate("/auth");
  };

  const handleLogout = async () => {
    await signOut();
    setActiveTab("home");
  };

  // Function to handle Step2gether website redirect
  const handleStep2getherClick = () => {
    window.open("https://step2gether.co.in/", "_blank");
  };

  // Function to handle DKMS registration
  const handleDKMSRegistration = () => {
    window.open("https://www.dkms-india.org/register-now?utm_source=google&utm_medium=cpc&utm_campaign=google_non_brand_keywords&gad_source=1&gad_campaignid=22474923569&gclid=CjwKCAjw4K3DBhBqEiwAYtG_9ECS-HMseR5R8pvzNqnBTmW7eJY6bmDg0rUkPv22fA-zgdGZQvBx0RoCqXQQAvD_BwE", "_blank");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 relative">
      {/* Healthcare Navigation */}
      <nav className="bg-white/95 backdrop-blur-md border-b border-blue-100 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Droplets className="h-8 w-8 text-red-600 animate-pulse" />
              <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent">
                Rakt-Daan
              </span>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden lg:flex space-x-1 xl:space-x-2">
              {mainNavigationItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`px-2 xl:px-3 py-2 rounded-md text-xs xl:text-sm font-medium transition-all duration-300 ${
                    activeTab === item.id 
                      ? "text-red-600 bg-red-50 transform scale-105 shadow-md" 
                      : "text-gray-900 hover:text-red-600 hover:scale-105 hover:bg-red-50"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Desktop Auth Buttons */}
            <div className="hidden lg:flex items-center space-x-3">
              {!user ? (
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleAuth("login")}
                    className="border-red-600 text-red-600 hover:bg-red-50"
                  >
                    <LogIn className="h-4 w-4 mr-2" />
                    Login
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => handleAuth("signup")}
                    className="bg-red-600 hover:bg-red-700 text-white"
                  >
                    <UserPlus className="h-4 w-4 mr-2" />
                    Sign Up
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setActiveTab("profile")}
                    className="border-red-600 text-red-600 hover:bg-red-50"
                  >
                    My Profile
                  </Button>
                  <Button
                    size="sm"
                    onClick={handleLogout}
                    variant="outline"
                    className="border-gray-300 text-gray-700 hover:bg-gray-50"
                  >
                    Logout
                  </Button>
                </>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="lg:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-gray-900 hover:text-red-600 p-2 rounded-md transition-all duration-300 hover:bg-red-50 hamburger-btn"
              >
                {mobileMenuOpen ? (
                  <X className="h-6 w-6 transition-transform duration-300 rotate-90" />
                ) : (
                  <Menu className="h-6 w-6 transition-transform duration-300 hover:rotate-90" />
                )}
              </button>
            </div>
          </div>

          {/* Enhanced Mobile Navigation Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden border-t border-red-100 py-4 bg-white/98 backdrop-blur-lg rounded-b-xl shadow-xl animate-slide-in hamburger-menu">
              <div className="flex flex-col space-y-1">
                {/* Auth buttons first in mobile */}
                {!user ? (
                  <div className="flex flex-col space-y-2 px-3 pb-4 border-b border-red-100 mb-4">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        handleAuth("login");
                        setMobileMenuOpen(false);
                      }}
                      className="w-full border-red-600 text-red-600 hover:bg-red-50 transition-all duration-300"
                    >
                      <LogIn className="h-4 w-4 mr-2" />
                      Login
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => {
                        handleAuth("signup");
                        setMobileMenuOpen(false);
                      }}
                      className="w-full bg-red-600 hover:bg-red-700 text-white transition-all duration-300"
                    >
                      <UserPlus className="h-4 w-4 mr-2" />
                      Sign Up
                    </Button>
                  </div>
                ) : (
                  <div className="flex flex-col space-y-2 px-3 pb-4 border-b border-red-100 mb-4">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setActiveTab("profile");
                        setMobileMenuOpen(false);
                      }}
                      className="w-full border-red-600 text-red-600 hover:bg-red-50"
                    >
                      My Profile
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => {
                        handleLogout();
                        setMobileMenuOpen(false);
                      }}
                      variant="outline"
                      className="w-full border-gray-300 text-gray-700 hover:bg-gray-50"
                    >
                      Logout
                    </Button>
                  </div>
                )}
                
                {/* Main Navigation */}
                <div className="px-3 mb-4">
                  <h3 className="text-sm font-semibold text-gray-600 mb-2">Main Menu</h3>
                  {mainNavigationItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActiveTab(item.id);
                        setMobileMenuOpen(false);
                      }}
                      className={`w-full text-left px-3 py-3 rounded-lg text-sm font-medium transition-all duration-300 transform hover:scale-102 ${
                        activeTab === item.id 
                          ? "text-red-600 bg-red-50 border-l-4 border-red-600 shadow-sm" 
                          : "text-gray-900 hover:text-red-600 hover:bg-red-50"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
                
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
        {activeTab === "home" && (
          <div className="space-y-12 sm:space-y-16">
            {/* Enhanced Hero Section */}
            <section className="text-center py-10 sm:py-20 relative">
              <div className="max-w-6xl mx-auto">
                {/* Enhanced Hero Content */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                  <div className="text-center lg:text-left space-y-6">
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-darker leading-tight text-center lg:text-left">
                      <span className="block text-gray-900">Your One Donation</span>
                      <span className="block bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent">
                        Saves Three Lives
                      </span>
                      <span className="block text-lg sm:text-xl text-gray-600 mt-2">Be a Hero, Save Families</span>
                    </h1>
                    <p className="text-base sm:text-lg text-gray-700 leading-relaxed text-center lg:text-left">
                      💝 <strong>Simple & Trusted:</strong> We connect blood donors with people in need.<br/>
                      🩺 Find verified donors near you → Get their contact details → Connect directly<br/>
                      🛡️ <strong>100% Fraud Protection:</strong> Full refund guarantee if any donor fails to fulfill commitment.
                    </p>
                    
                    {/* Interactive CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                      <Button 
                        size="lg" 
                        className="bg-red-600 hover:bg-red-700 text-white px-6 sm:px-8 py-3 btn-primary group"
                        onClick={() => setActiveTab("request-blood")}
                      >
                        <Heart className="h-5 w-5 mr-2 group-hover:animate-pulse" />
                        Request Blood Now
                      </Button>
                      <Button 
                        size="lg" 
                        variant="outline" 
                        className="border-red-600 text-red-600 hover:bg-red-50 px-6 sm:px-8 py-3"
                        onClick={() => setActiveTab("donate")}
                      >
                        <Users className="h-4 w-4 mr-2" />
                        Become Donor
                      </Button>
                    </div>
                    
                    {/* Quick Action Cards */}
                    <div className="grid grid-cols-2 gap-4 mt-8 justify-center">
                      <Card 
                        className="cursor-pointer hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
                        onClick={() => setActiveTab("request-blood")}
                      >
                        <CardContent className="p-4 text-center">
                          <Heart className="h-8 w-8 text-red-600 mx-auto mb-2" />
                          <p className="font-medium text-sm text-darker">Request Blood</p>
                        </CardContent>
                      </Card>
                      
                      <Card 
                        className="cursor-pointer hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
                        onClick={() => setActiveTab("donate")}
                      >
                        <CardContent className="p-4 text-center">
                          <Users className="h-8 w-8 text-red-600 mx-auto mb-2" />
                          <p className="font-medium text-sm text-darker">Become Donor</p>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                  
                  {/* Image Section */}
                  <div className="flex justify-center">
                    <div className="relative">
                      <img 
                        src="/lovable-uploads/b09101f3-9fc3-400f-b569-72df618a4dc0.png" 
                        alt="Blood Donation Process" 
                        className="w-full max-w-xs rounded-xl shadow-lg"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-red-100/20 to-transparent rounded-xl"></div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* DKMS Stem Cell Donor Section */}
            <section className="py-8 bg-gradient-to-br from-purple-50 to-white rounded-2xl shadow-lg">
              <div className="text-center mb-8">
                <div className="flex justify-center mb-6">
                  <div className="bg-gradient-to-r from-purple-600 to-purple-800 p-4 rounded-full shadow-lg">
                    <Heart className="h-12 w-12 text-white" />
                  </div>
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                  Join the Stem Cell Donor Movement
                </h2>
                <div className="text-left max-w-4xl mx-auto mb-8">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Why Join DKMS India?</h3>
                  <ul className="text-lg text-gray-600 space-y-3">
                    <li className="flex items-start">
                      <span className="text-purple-600 mr-2">•</span>
                      <span>Partner with DKMS India to save lives from blood cancer</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-purple-600 mr-2">•</span>
                      <span>Every stem cell donor registered could be the match that saves someone's life</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-purple-600 mr-2">•</span>
                      <span>Join thousands of heroes in our mission to eliminate blood cancer</span>
                    </li>
                  </ul>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                <Card className="text-center p-6 hover:shadow-xl transition-all duration-300 transform hover:scale-105 bg-gradient-to-br from-purple-50 to-white border-purple-100">
                  <div className="bg-purple-600 text-white p-3 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                    <Shield className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Free Registration</h3>
                  <ul className="text-gray-600 text-left space-y-2">
                    <li className="flex items-start">
                      <span className="text-purple-600 mr-2">•</span>
                      <span>Get your free stem cell donor kit delivered to your home</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-purple-600 mr-2">•</span>
                      <span>Simple cheek swab test - takes only 2 minutes</span>
                    </li>
                  </ul>
                </Card>
                
                <Card className="text-center p-6 hover:shadow-xl transition-all duration-300 transform hover:scale-105 bg-gradient-to-br from-red-50 to-white border-red-100">
                  <div className="bg-red-600 text-white p-3 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                    <Heart className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Save Lives</h3>
                  <ul className="text-gray-600 text-left space-y-2">
                    <li className="flex items-start">
                      <span className="text-red-600 mr-2">•</span>
                      <span>You could be the perfect match for someone fighting blood cancer</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-600 mr-2">•</span>
                      <span>Be their hero and give them a second chance at life</span>
                    </li>
                  </ul>
                </Card>
              </div>

              <div className="text-center">
                <Button 
                  size="lg"
                  className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white px-8 py-4 text-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  onClick={handleDKMSRegistration}
                >
                  <ExternalLink className="h-5 w-5 mr-2" />
                  Order Your Stem Cell Donor Kit Right Now - FREE by DKMS
                </Button>
              </div>
            </section>

            {/* Donor Flow Chart Section */}
            <DonorFlowChart />

            {/* How Our Platform Works */}
            <section className="py-8 sm:py-16 bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl">
              <div className="text-center mb-8">
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">How Our Platform Works</h2>
                <p className="text-lg text-gray-600">Simple 3-step process to connect donors with those in need</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                <Card className="text-center p-6 bg-white hover:shadow-lg transition-all duration-300">
                  <div className="bg-red-600 text-white p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                    <span className="text-2xl font-bold">1</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Find Verified Donors</h3>
                  <p className="text-gray-600">Our AI matches you with nearest, verified donors based on blood type and location</p>
                </Card>
                
                <Card className="text-center p-6 bg-white hover:shadow-lg transition-all duration-300">
                  <div className="bg-blue-600 text-white p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                    <span className="text-2xl font-bold">2</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Get Contact Details</h3>
                  <p className="text-gray-600">Receive direct contact information to communicate with donors personally</p>
                </Card>
                
                <Card className="text-center p-6 bg-white hover:shadow-lg transition-all duration-300">
                  <div className="bg-green-600 text-white p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                    <span className="text-2xl font-bold">3</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">Protected Transaction</h3>
                  <p className="text-gray-600">Secure payment with full refund guarantee if donor doesn't fulfill commitment</p>
                </Card>
              </div>
            </section>

            {/* Scrollable Facts Section */}
            <section className="py-8 sm:py-16 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl">
              <div className="text-center mb-8">
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Blood Donation Facts</h2>
                <p className="text-lg text-gray-600">Scroll to discover amazing facts about blood donation</p>
              </div>
              
              <div className="relative">
                <div className="flex overflow-x-auto scrollbar-hide space-x-6 px-4 pb-4">
                  <Card className="flex-shrink-0 w-80 bg-gradient-to-br from-red-50 to-white border-red-200 hover:shadow-lg transition-all duration-300">
                    <CardContent className="p-6 text-center">
                      <Heart className="h-12 w-12 text-red-600 mx-auto mb-4" />
                      <h3 className="text-xl font-bold text-red-800 mb-3">Every 2 Seconds</h3>
                      <p className="text-gray-700">Someone in India needs blood every 2 seconds. Your donation can be the difference between life and death.</p>
                    </CardContent>
                  </Card>

                  <Card className="flex-shrink-0 w-80 bg-gradient-to-br from-blue-50 to-white border-blue-200 hover:shadow-lg transition-all duration-300">
                    <CardContent className="p-6 text-center">
                      <Users className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                      <h3 className="text-xl font-bold text-blue-800 mb-3">1 Donation = 3 Lives</h3>
                      <p className="text-gray-700">When you donate blood, you don't just save one life, but potentially three lives through blood components.</p>
                    </CardContent>
                  </Card>

                  <Card className="flex-shrink-0 w-80 bg-gradient-to-br from-green-50 to-white border-green-200 hover:shadow-lg transition-all duration-300">
                    <CardContent className="p-6 text-center">
                      <Shield className="h-12 w-12 text-green-600 mx-auto mb-4" />
                      <h3 className="text-xl font-bold text-green-800 mb-3">100% Safe Process</h3>
                      <p className="text-gray-700">Blood donation is completely safe with sterile, single-use equipment. No risk of infection to donors.</p>
                    </CardContent>
                  </Card>

                  <Card className="flex-shrink-0 w-80 bg-gradient-to-br from-purple-50 to-white border-purple-200 hover:shadow-lg transition-all duration-300">
                    <CardContent className="p-6 text-center">
                      <Brain className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                      <h3 className="text-xl font-bold text-purple-800 mb-3">Health Benefits</h3>
                      <p className="text-gray-700">Regular blood donation reduces the risk of heart disease and helps maintain good health through free check-ups.</p>
                    </CardContent>
                  </Card>

                  <Card className="flex-shrink-0 w-80 bg-gradient-to-br from-yellow-50 to-white border-yellow-200 hover:shadow-lg transition-all duration-300">
                    <CardContent className="p-6 text-center">
                      <Award className="h-12 w-12 text-yellow-600 mx-auto mb-4" />
                      <h3 className="text-xl font-bold text-yellow-800 mb-3">Quick Recovery</h3>
                      <p className="text-gray-700">Your body replaces the donated blood within 24-48 hours. You can donate again after 3 months.</p>
                    </CardContent>
                  </Card>

                  <Card className="flex-shrink-0 w-80 bg-gradient-to-br from-indigo-50 to-white border-indigo-200 hover:shadow-lg transition-all duration-300">
                    <CardContent className="p-6 text-center">
                      <Globe className="h-12 w-12 text-indigo-600 mx-auto mb-4" />
                      <h3 className="text-xl font-bold text-indigo-800 mb-3">Universal Impact</h3>
                      <p className="text-gray-700">Blood knows no boundaries of caste, religion, or economic status. Your donation helps everyone equally.</p>
                    </CardContent>
                  </Card>
                </div>
                
                {/* Scroll indicators */}
                <div className="flex justify-center mt-6">
                  <div className="flex space-x-2">
                    <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></div>
                    <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse delay-100"></div>
                    <div className="w-2 h-2 bg-green-600 rounded-full animate-pulse delay-200"></div>
                  </div>
                </div>
              </div>
            </section>

            {/* Enhanced Support Our Mission Section */}
            <section className="py-8 sm:py-16">
              <div className="text-center mb-8 sm:mb-12">
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">Support Our Life-Saving Mission</h2>
                <div className="text-left max-w-3xl mx-auto mb-8">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Join the Hero Community</h3>
                  <ul className="text-lg text-gray-600 space-y-3">
                    <li className="flex items-start">
                      <span className="text-red-600 mr-2">❤️</span>
                      <span>Join millions of Indians saving lives daily through blood donation</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-600 mr-2">🏥</span>
                      <span>Your donation brings joy to entire families and saves multiple lives</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-600 mr-2">🌟</span>
                      <span>Help build a healthier India for everyone through your contribution</span>
                    </li>
                  </ul>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                <Card 
                  className="text-center p-6 hover:shadow-xl transition-all duration-300 transform hover:scale-105 bg-gradient-to-br from-red-50 to-white border-red-100 cursor-pointer"
                  onClick={() => setActiveTab("donate")}
                >
                  <div className="bg-red-600 text-white p-3 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                    <Heart className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Save Lives Daily</h3>
                  <ul className="text-gray-600 text-left space-y-2">
                    <li className="flex items-start">
                      <span className="text-red-600 mr-2">•</span>
                      <span>Every donation can save up to 3 lives</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-red-600 mr-2">•</span>
                      <span>Make a lasting impact on families in Kanpur</span>
                    </li>
                  </ul>
                </Card>
                
                <Card 
                  className="text-center p-6 hover:shadow-xl transition-all duration-300 transform hover:scale-105 bg-gradient-to-br from-blue-50 to-white border-blue-100 cursor-pointer"
                  onClick={() => setActiveTab("rewards")}
                >
                  <div className="bg-blue-600 text-white p-3 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                    <Award className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Earn Rewards</h3>
                  <ul className="text-gray-600 text-left space-y-2">
                    <li className="flex items-start">
                      <span className="text-blue-600 mr-2">•</span>
                      <span>Get exclusive NFT badges and crypto tokens</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-600 mr-2">•</span>
                      <span>Receive recognition for your heroic contributions</span>
                    </li>
                  </ul>
                </Card>
                
                <Card 
                  className="text-center p-6 hover:shadow-xl transition-all duration-300 transform hover:scale-105 bg-gradient-to-br from-green-50 to-white border-green-100 cursor-pointer"
                  onClick={() => setActiveTab("chat")}
                >
                  <div className="bg-green-600 text-white p-3 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                    <Globe className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">Build Community</h3>
                  <ul className="text-gray-600 text-left space-y-2">
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2">•</span>
                      <span>Connect with like-minded donors</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-green-600 mr-2">•</span>
                      <span>Be part of Kanpur's growing health network</span>
                    </li>
                  </ul>
                </Card>
              </div>

              <div className="text-center">
                <Button 
                  size="lg"
                  className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-8 py-4 text-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  onClick={() => setActiveTab("donate")}
                >
                  <Star className="h-5 w-5 mr-2" />
                  Become a Hero Today
                </Button>
              </div>
            </section>

            {/* Enhanced Features Section */}
            <section>
              <div className="text-center mb-8 sm:mb-12">
                <h2 className="text-2xl sm:text-3xl font-bold text-darker mb-4">Revolutionary Features for Kanpur</h2>
                <p className="text-gray-700 max-w-2xl mx-auto text-sm sm:text-base">
                  Experience the next generation of blood donation with AI-driven health assessments, 
                  blockchain rewards, and smart donor matching across Kanpur, UP.
                </p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
                <Card 
                  className="border-red-100 hover:shadow-xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 cursor-pointer group"
                  onClick={() => setActiveTab("ai-health")}
                >
                  <CardHeader className="text-center pb-4">
                    <Brain className="h-10 sm:h-12 w-10 sm:w-12 text-blue-600 mx-auto mb-4 group-hover:animate-pulse" />
                    <CardTitle className="text-darker text-lg sm:text-xl">AI Health Assessment</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-sm sm:text-base text-gray-700">
                      Advanced AI algorithms assess your donation eligibility with personalized health recommendations.
                    </CardDescription>
                  </CardContent>
                </Card>

                <Card 
                  className="border-red-100 hover:shadow-xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 cursor-pointer group"
                  onClick={() => setActiveTab("nft-badges")}
                >
                  <CardHeader className="text-center pb-4">
                    <Award className="h-10 sm:h-12 w-10 sm:w-12 text-purple-600 mx-auto mb-4 group-hover:animate-bounce" />
                    <CardTitle className="text-darker text-lg sm:text-xl">NFT Rewards</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-sm sm:text-base text-gray-700">
                      Earn exclusive blockchain-verified NFT badges and crypto tokens for your life-saving donations.
                    </CardDescription>
                  </CardContent>
                </Card>

                <Card 
                  className="border-red-100 hover:shadow-xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 cursor-pointer group"
                  onClick={() => setActiveTab("blogs")}
                >
                  <CardHeader className="text-center pb-4">
                    <MapPin className="h-10 sm:h-12 w-10 sm:w-12 text-green-600 mx-auto mb-4 group-hover:animate-pulse" />
                    <CardTitle className="text-darker text-lg sm:text-xl">Health Blogs</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-sm sm:text-base text-gray-700">
                      Read and share health-related blogs, experiences, and expert advice from our community.
                    </CardDescription>
                  </CardContent>
                </Card>

                <Card 
                  className="border-red-100 hover:shadow-xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 cursor-pointer group"
                  onClick={() => setActiveTab("chat")}
                >
                  <CardHeader className="text-center pb-4">
                    <Building2 className="h-10 sm:h-12 w-10 sm:w-12 text-orange-600 mx-auto mb-4 group-hover:animate-pulse" />
                    <CardTitle className="text-darker text-lg sm:text-xl">Community Chat</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-sm sm:text-base text-gray-700">
                      Connect with donors, patients, and medical professionals in our interactive community chat.
                    </CardDescription>
                  </CardContent>
                </Card>
              </div>
            </section>

            {/* Enhanced Animated Stats Section */}
            <section className="bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-6 sm:p-12 text-white transform hover:scale-105 transition-transform duration-300 shadow-2xl">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-8 text-center">
                <div className="transform hover:scale-110 transition-transform duration-300">
                  <div className="text-2xl sm:text-4xl font-bold mb-2">{animatedStats.lives.toLocaleString()}</div>
                  <div className="text-red-100 text-xs sm:text-base">Lives Saved in Kanpur</div>
                </div>
                <div className="transform hover:scale-110 transition-transform duration-300">
                  <div className="text-2xl sm:text-4xl font-bold mb-2">{animatedStats.donors.toLocaleString()}</div>
                  <div className="text-red-100 text-xs sm:text-base">Active Donors</div>
                </div>
                <div className="transform hover:scale-110 transition-transform duration-300">
                  <div className="text-2xl sm:text-4xl font-bold mb-2">{animatedStats.bloodbanks.toLocaleString()}</div>
                  <div className="text-red-100 text-xs sm:text-base">Blood Banks</div>
                </div>
                <div className="transform hover:scale-110 transition-transform duration-300">
                  <div className="text-2xl sm:text-4xl font-bold mb-2">{animatedStats.hospitals.toLocaleString()}</div>
                  <div className="text-red-100 text-xs sm:text-base">Partner Hospitals</div>
                </div>
              </div>
            </section>

            {/* Simple Payment Info */}
            <section className="py-8 sm:py-16 bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl">
              <div className="text-center">
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Simple & Secure Payments</h2>
                <p className="text-lg text-gray-600 mb-8">Pay safely using UPI, Cards, or Net Banking</p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                  <Card className="p-6 bg-white hover:shadow-lg transition-all duration-300">
                    <Smartphone className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-gray-900 mb-2">UPI Payments</h3>
                    <p className="text-gray-600">PhonePe, Paytm, GPay</p>
                  </Card>
                  
                  <Card className="p-6 bg-white hover:shadow-lg transition-all duration-300">
                    <CreditCard className="h-12 w-12 text-green-600 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Cards & Banking</h3>
                    <p className="text-gray-600">Debit, Credit & Net Banking</p>
                  </Card>
                  
                  <Card className="p-6 bg-white hover:shadow-lg transition-all duration-300">
                    <Shield className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-gray-900 mb-2">100% Secure</h3>
                    <p className="text-gray-600">SSL encrypted, fraud protection</p>
                  </Card>
                </div>
              </div>
            </section>

            {/* Updated Sponsors Section */}
            <section className="py-8 sm:py-16">
              <div className="text-center mb-8 sm:mb-12">
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">Our Kanpur Partners</h2>
                <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base">
                  Trusted by leading hospitals, blood banks, path labs, and NGOs in Kanpur
                </p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
                <Card className="hover:shadow-lg transition-all duration-300 transform hover:scale-105 border-red-100">
                  <CardContent className="p-4 sm:p-6 text-center">
                    <Building2 className="h-10 sm:h-12 w-10 sm:w-12 text-red-600 mx-auto mb-4" />
                    <h3 className="font-bold text-gray-900 mb-2 text-sm sm:text-base">Major Hospitals</h3>
                    <p className="text-gray-600 text-xs sm:text-sm">GSVM Medical College, Regency Hospital, LLR Hospital</p>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-all duration-300 transform hover:scale-105 border-red-100">
                  <CardContent className="p-4 sm:p-6 text-center">
                    <Heart className="h-10 sm:h-12 w-10 sm:w-12 text-red-600 mx-auto mb-4" />
                    <h3 className="font-bold text-gray-900 mb-2 text-sm sm:text-base">Blood Banks</h3>
                    <p className="text-gray-600 text-xs sm:text-sm">Red Cross Blood Bank, Voluntary Blood Bank Kanpur</p>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-all duration-300 transform hover:scale-105 border-red-100">
                  <CardContent className="p-4 sm:p-6 text-center">
                    <Shield className="h-10 sm:h-12 w-10 sm:w-12 text-red-600 mx-auto mb-4" />
                    <h3 className="font-bold text-gray-900 mb-2 text-sm sm:text-base">Path Labs</h3>
                    <p className="text-gray-600 text-xs sm:text-sm">SRL Diagnostics, Dr. Lal PathLabs, Metropolis Healthcare</p>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-all duration-300 transform hover:scale-105 border-red-100">
                  <CardContent className="p-4 sm:p-6 text-center">
                    <Users className="h-10 sm:h-12 w-10 sm:w-12 text-red-600 mx-auto mb-4" />
                    <h3 className="font-bold text-gray-900 mb-2 text-sm sm:text-base">NGOs</h3>
                    <p className="text-gray-600 text-xs sm:text-sm">Kanpur Blood Donation Society, Life Savers NGO</p>
                  </CardContent>
                </Card>
              </div>
            </section>
          </div>
        )}

        {activeTab === "about" && (
          <div className="space-y-12">
            {/* About Rakt-Daan Section */}
            <section className="text-center py-10">
              <h1 className="text-4xl font-bold text-gray-900 mb-8">About Rakt-Daan</h1>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
                <div className="text-left">
                  <h2 className="text-3xl font-semibold text-red-600 mb-6">Our Mission</h2>
                  <p className="text-lg text-gray-700 leading-relaxed mb-6">
                    Rakt-Daan is revolutionizing blood donation in Kanpur, Uttar Pradesh, through innovative AI-powered health assessments, 
                    blockchain-verified rewards, and smart donor matching systems. We're building a comprehensive ecosystem that makes 
                    blood donation safer, more rewarding, and accessible to everyone.
                  </p>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    Our platform connects donors, hospitals, blood banks, and patients in a seamless network, ensuring that 
                    no life is lost due to blood shortage in our city.
                  </p>
                </div>
                
                <div className="flex justify-center">
                  <Card className="p-8 bg-gradient-to-br from-red-50 to-white border-red-200 shadow-xl">
                    <div className="text-center">
                      <Droplets className="h-20 w-20 text-red-600 mx-auto mb-4" />
                      <h3 className="text-2xl font-bold text-gray-900 mb-4">Saving Lives Together</h3>
                      <p className="text-gray-600">
                        Every drop counts, every donor matters, every life saved is a victory for our community.
                      </p>
                    </div>
                  </Card>
                </div>
              </div>

              {/* Developer Section */}
              <div className="bg-white rounded-2xl shadow-xl p-8 mb-16">
                <h2 className="text-3xl font-semibold text-gray-900 mb-8">Meet the Developer</h2>
                
                <div className="max-w-4xl mx-auto">
                  <Card className="p-8 bg-gradient-to-br from-blue-50 to-white border-blue-200">
                    <div className="flex flex-col md:flex-row items-center gap-8">
                      <div className="w-32 h-32 bg-gradient-to-br from-blue-600 to-blue-800 rounded-full flex items-center justify-center text-white text-4xl font-bold">
                        Dev
                      </div>
                      
                      <div className="text-center md:text-left flex-1">
                        <h3 className="text-2xl font-bold text-gray-900 mb-4 text-sm sm:text-base">Our Development Team</h3>
                        <p className="text-gray-700 text-sm sm:text-base mb-4">
                          Passionate developers and healthcare enthusiasts from Kanpur, dedicated to leveraging 
                          technology for social good. With expertise in AI, blockchain, and healthcare systems, 
                          we're committed to making blood donation more efficient and rewarding.
                        </p>
                        <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                          <Badge className="bg-blue-100 text-blue-800">Full Stack Development</Badge>
                          <Badge className="bg-green-100 text-green-800">AI & ML</Badge>
                          <Badge className="bg-purple-100 text-purple-800">Blockchain</Badge>
                          <Badge className="bg-red-100 text-red-800">Healthcare Tech</Badge>
                        </div>
                      </div>
                    </div>
                  </Card>
                </div>
              </div>

              {/* Step2gether Social Foundation Section */}
              <div className="bg-gradient-to-br from-green-50 to-white rounded-2xl shadow-xl p-8">
                <h2 className="text-3xl font-semibold text-green-800 mb-8">Step2gether Social Foundation</h2>
                
                <div className="max-w-5xl mx-auto">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                    <div className="text-left">
                      <div className="flex items-center mb-6">
                        <div className="bg-green-600 text-white p-3 rounded-full mr-4">
                          <Heart className="h-8 w-8" />
                        </div>
                        <h3 className="text-2xl font-bold text-green-800">Part of Something Bigger</h3>
                      </div>
                      
                      <p className="text-lg text-gray-700 leading-relaxed mb-6">
                        Rakt-Daan is proudly developed under the umbrella of <strong>Step2gether Social Foundation</strong>, 
                        a non-profit organization dedicated to creating positive social impact through technology and community engagement.
                      </p>
                      
                      <div className="space-y-4 mb-6">
                        <div className="flex items-start">
                          <Target className="h-6 w-6 text-green-600 mr-3 mt-1 flex-shrink-0" />
                          <div>
                            <h4 className="font-semibold text-gray-900">Social Impact</h4>
                            <p className="text-gray-600">Leveraging technology to solve real-world problems in healthcare and community welfare.</p>
                          </div>
                        </div>
                        
                        <div className="flex items-start">
                          <Users className="h-6 w-6 text-green-600 mr-3 mt-1 flex-shrink-0" />
                          <div>
                            <h4 className="font-semibold text-gray-900">Community Building</h4>
                            <p className="text-gray-600">Bringing people together for causes that matter, creating lasting positive change.</p>
                          </div>
                        </div>
                        
                        <div className="flex items-start">
                          <Globe className="h-6 w-6 text-green-600 mr-3 mt-1 flex-shrink-0" />
                          <div>
                            <h4 className="font-semibold text-gray-900">Innovation for Good</h4>
                            <p className="text-gray-600">Using cutting-edge technology like AI and blockchain for humanitarian purposes.</p>
                          </div>
                        </div>
                      </div>

                      <Button 
                        className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white"
                        onClick={handleStep2getherClick}
                      >
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Visit Step2gether Website
                      </Button>
                    </div>
                    
                    <div className="flex justify-center">
                      <Card className="p-8 bg-white border-green-200 shadow-lg cursor-pointer hover:shadow-xl transition-shadow" onClick={handleStep2getherClick}>
                        <div className="text-center">
                          <div className="bg-gradient-to-br from-green-600 to-green-800 text-white p-4 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                            <Building2 className="h-10 w-10" />
                          </div>
                          <h4 className="text-xl font-bold text-green-800 mb-2">Step2gether</h4>
                          <p className="text-green-600 font-semibold mb-4">Social Foundation</p>
                          <p className="text-gray-600 text-sm">
                            Building bridges between technology and humanity, one step at a time.
                          </p>
                        </div>
                      </Card>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Core Navigation Tabs */}
        {activeTab === "request-blood" && <BloodRequestForm />}
        {activeTab === "donate" && <DonorRegistration />}
        {activeTab === "availability" && <BloodAvailabilityDashboard />}
        {activeTab === "hospitals" && <HospitalDirectory />}

        {/* Additional Tabs for Authenticated Users */}
        {activeTab === "profile" && user && <DonorProfile />}
        {activeTab === "health-dashboard" && user && <HealthDashboard />}
        {activeTab === "matching" && <DonorMatchingSystem />}
        {activeTab === "requests" && <BloodRequests />}
      </main>

      {/* Enhanced Chatbot */}
      <DonorChatbot />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Index;
