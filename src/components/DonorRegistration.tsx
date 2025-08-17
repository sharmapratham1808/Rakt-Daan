
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Heart, Shield, Award, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export const DonorRegistration = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    fullName: "",
    age: "",
    bloodType: "",
    weight: "",
    location: "",
    phone: "",
    email: "",
    lastDonation: "",
    medicalConditions: "",
    medications: "",
    agreeToTerms: false,
    agreeToNotifications: false
  });

  const [eligibilityCheck, setEligibilityCheck] = useState<string | null>(null);

  const checkEligibility = () => {
    const age = parseInt(formData.age);
    const weight = parseInt(formData.weight);
    
    if (age < 18 || age > 65) {
      setEligibilityCheck("not-eligible");
      return;
    }
    
    if (weight < 50) {
      setEligibilityCheck("not-eligible");
      return;
    }
    
    if (formData.lastDonation) {
      const lastDonationDate = new Date(formData.lastDonation);
      const threeMonthsAgo = new Date();
      threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3);
      
      if (lastDonationDate > threeMonthsAgo) {
        setEligibilityCheck("not-eligible");
        return;
      }
    }
    
    setEligibilityCheck("eligible");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (eligibilityCheck !== "eligible") {
      toast({
        title: "Eligibility Check Required",
        description: "Please complete the eligibility check before registering.",
        variant: "destructive"
      });
      return;
    }
    
    // Simulate profile creation
    toast({
      title: "Registration Successful!",
      description: "Welcome to Rakt Daan! Your donor profile has been created successfully.",
    });

    // Reset form
    setFormData({
      fullName: "",
      age: "",
      bloodType: "",
      weight: "",
      location: "",
      phone: "",
      email: "",
      lastDonation: "",
      medicalConditions: "",
      medications: "",
      agreeToTerms: false,
      agreeToNotifications: false
    });
    setEligibilityCheck(null);
  };

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <Heart className="h-16 w-16 text-red-600 mx-auto mb-4" />
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Become a Blood Donor</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Join our community of life-savers and earn recognition for your donations. Your profile will be securely stored and verified.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Donor Registration</CardTitle>
              <CardDescription>
                Please provide accurate information for your donor profile and eligibility verification.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="fullName">Full Name</Label>
                    <Input
                      id="fullName"
                      value={formData.fullName}
                      onChange={(e) => handleInputChange("fullName", e.target.value)}
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="age">Age</Label>
                    <Input
                      id="age"
                      type="number"
                      value={formData.age}
                      onChange={(e) => handleInputChange("age", e.target.value)}
                      placeholder="Your age"
                      min="18"
                      max="65"
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="bloodType">Blood Type</Label>
                    <Select onValueChange={(value) => handleInputChange("bloodType", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select your blood type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="A+">A+</SelectItem>
                        <SelectItem value="A-">A-</SelectItem>
                        <SelectItem value="B+">B+</SelectItem>
                        <SelectItem value="B-">B-</SelectItem>
                        <SelectItem value="AB+">AB+</SelectItem>
                        <SelectItem value="AB-">AB-</SelectItem>
                        <SelectItem value="O+">O+</SelectItem>
                        <SelectItem value="O-">O-</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="weight">Weight (kg)</Label>
                    <Input
                      id="weight"
                      type="number"
                      value={formData.weight}
                      onChange={(e) => handleInputChange("weight", e.target.value)}
                      placeholder="Your weight in kg"
                      min="50"
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="location">Location</Label>
                    <Input
                      id="location"
                      value={formData.location}
                      onChange={(e) => handleInputChange("location", e.target.value)}
                      placeholder="City, State"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => handleInputChange("phone", e.target.value)}
                      placeholder="Your phone number"
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    placeholder="your.email@example.com"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="lastDonation">Last Blood Donation (if any)</Label>
                  <Input
                    id="lastDonation"
                    type="date"
                    value={formData.lastDonation}
                    onChange={(e) => handleInputChange("lastDonation", e.target.value)}
                  />
                </div>

                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="agreeToTerms"
                      checked={formData.agreeToTerms}
                      onCheckedChange={(checked) => handleInputChange("agreeToTerms", checked as boolean)}
                    />
                    <Label htmlFor="agreeToTerms" className="text-sm">
                      I agree to the terms and conditions and privacy policy
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="agreeToNotifications"
                      checked={formData.agreeToNotifications}
                      onCheckedChange={(checked) => handleInputChange("agreeToNotifications", checked as boolean)}
                    />
                    <Label htmlFor="agreeToNotifications" className="text-sm">
                      I agree to receive notifications about blood requests in my area
                    </Label>
                  </div>
                </div>

                <div className="flex space-x-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={checkEligibility}
                    className="flex-1"
                  >
                    Check Eligibility
                  </Button>
                  <Button
                    type="submit"
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white"
                    disabled={eligibilityCheck !== "eligible" || !formData.agreeToTerms}
                  >
                    Register as Donor
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          {eligibilityCheck && (
            <Card className={eligibilityCheck === "eligible" ? "border-green-200 bg-green-50" : "border-red-200 bg-red-50"}>
              <CardContent className="p-6">
                <div className="text-center">
                  {eligibilityCheck === "eligible" ? (
                    <>
                      <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-3" />
                      <h3 className="font-semibold text-green-900 mb-2">Eligible to Donate!</h3>
                      <p className="text-sm text-green-700">
                        Great! You meet all the requirements for blood donation.
                      </p>
                    </>
                  ) : (
                    <>
                      <Shield className="h-12 w-12 text-red-600 mx-auto mb-3" />
                      <h3 className="font-semibold text-red-900 mb-2">Not Eligible</h3>
                      <p className="text-sm text-red-700">
                        Unfortunately, you don't meet the current eligibility requirements. Please consult with a healthcare provider.
                      </p>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          )}

          <Card className="border-red-100">
            <CardHeader>
              <CardTitle className="text-red-900">Donor Benefits</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start space-x-3">
                <Award className="h-5 w-5 text-red-600 mt-1" />
                <div>
                  <h4 className="font-medium text-gray-900">Reward Tokens</h4>
                  <p className="text-sm text-gray-600">Earn RAKT tokens for each donation</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Shield className="h-5 w-5 text-red-600 mt-1" />
                <div>
                  <h4 className="font-medium text-gray-900">Digital Certificates</h4>
                  <p className="text-sm text-gray-600">Unique digital certificates for milestones</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Heart className="h-5 w-5 text-red-600 mt-1" />
                <div>
                  <h4 className="font-medium text-gray-900">Impact Tracking</h4>
                  <p className="text-sm text-gray-600">See how many lives you've helped save</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-red-50 to-red-100 border-red-200">
            <CardContent className="p-6">
              <div className="text-center">
                <h3 className="font-semibold text-red-900 mb-2">Eligibility Requirements</h3>
                <ul className="text-sm text-red-700 space-y-1 text-left">
                  <li>• Age: 18-65 years</li>
                  <li>• Weight: At least 50 kg</li>
                  <li>• 3 months gap between donations</li>
                  <li>• Good general health</li>
                  <li>• No recent illness or medication</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
