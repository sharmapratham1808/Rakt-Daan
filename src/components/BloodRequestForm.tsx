import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Heart, MapPin, Clock, Phone, User, Droplets, AlertTriangle, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export const BloodRequestForm = () => {
  const [formData, setFormData] = useState({
    patientName: "",
    bloodGroup: "",
    hospitalName: "",
    contactNumber: "",
    emergencyContact: "",
    unitsNeeded: "",
    urgencyLevel: "",
    location: "",
    medicalCondition: "",
    additionalNotes: "",
    requesterName: "",
    relationship: ""
  });

  const { toast } = useToast();

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Blood Request Submitted Successfully!",
      description: "We're connecting you with nearby donors. You'll receive updates soon.",
    });
    // Reset form
    setFormData({
      patientName: "",
      bloodGroup: "",
      hospitalName: "",
      contactNumber: "",
      emergencyContact: "",
      unitsNeeded: "",
      urgencyLevel: "",
      location: "",
      medicalCondition: "",
      additionalNotes: "",
      requesterName: "",
      relationship: ""
    });
  };

  const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
  const urgencyLevels = [
    { value: "critical", label: "Critical (Within 2 hours)", color: "bg-red-600 text-white" },
    { value: "urgent", label: "Urgent (Within 6 hours)", color: "bg-orange-500 text-white" },
    { value: "moderate", label: "Moderate (Within 24 hours)", color: "bg-yellow-500 text-white" },
    { value: "planned", label: "Planned (Within 48 hours)", color: "bg-green-500 text-white" }
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <div className="flex justify-center mb-4">
          <div className="p-4 bg-red-100 rounded-full">
            <Heart className="h-12 w-12 text-red-600 animate-pulse" />
          </div>
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Request Blood Donation</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Submit your blood requirement and connect with verified donors in Kanpur within minutes.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Quick Stats */}
        <div className="lg:col-span-1">
          <Card className="mb-6 bg-gradient-to-br from-red-50 to-red-100 border-red-200">
            <CardHeader>
              <CardTitle className="flex items-center text-red-800">
                <AlertTriangle className="h-5 w-5 mr-2" />
                Emergency Support
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                  <div className="text-2xl font-bold text-red-600">24/7</div>
                  <div className="text-sm text-gray-600">Available</div>
                </div>
                <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                  <div className="text-2xl font-bold text-blue-600">5-15</div>
                  <div className="text-sm text-gray-600">Minutes Response</div>
                </div>
                <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                  <div className="text-2xl font-bold text-green-600">3000+</div>
                  <div className="text-sm text-gray-600">Active Donors</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-blue-50 border-blue-200">
            <CardHeader>
              <CardTitle className="text-blue-800">Important Guidelines</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-blue-700 space-y-2">
              <p>• Ensure all information is accurate</p>
              <p>• Hospital verification may be required</p>
              <p>• Keep contact numbers active</p>
              <p>• Prepare medical documents</p>
              <p>• Coordinate with hospital staff</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Form */}
        <div className="lg:col-span-2">
          <Card className="shadow-xl">
            <CardHeader className="bg-gradient-to-r from-red-600 to-red-700 text-white rounded-t-lg">
              <CardTitle className="text-2xl">Blood Request Details</CardTitle>
              <CardDescription className="text-red-100">
                Fill out all required fields to connect with donors quickly
              </CardDescription>
            </CardHeader>
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Patient Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">Patient Information</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="patientName" className="flex items-center">
                        <User className="h-4 w-4 mr-2 text-gray-600" />
                        Patient Name *
                      </Label>
                      <Input
                        id="patientName"
                        placeholder="Enter patient's full name"
                        value={formData.patientName}
                        onChange={(e) => handleInputChange("patientName", e.target.value)}
                        className="border-gray-300 focus:border-red-500"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="bloodGroup" className="flex items-center">
                        <Droplets className="h-4 w-4 mr-2 text-red-600" />
                        Blood Group Required *
                      </Label>
                      <select
                        id="bloodGroup"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
                        value={formData.bloodGroup}
                        onChange={(e) => handleInputChange("bloodGroup", e.target.value)}
                        required
                      >
                        <option value="">Select Blood Group</option>
                        {bloodGroups.map(group => (
                          <option key={group} value={group}>{group}</option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="unitsNeeded">Blood Units Needed *</Label>
                      <Input
                        id="unitsNeeded"
                        type="number"
                        min="1"
                        max="10"
                        placeholder="Number of units"
                        value={formData.unitsNeeded}
                        onChange={(e) => handleInputChange("unitsNeeded", e.target.value)}
                        className="border-gray-300 focus:border-red-500"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="medicalCondition">Medical Condition *</Label>
                      <Input
                        id="medicalCondition"
                        placeholder="e.g., Surgery, Accident, Anemia"
                        value={formData.medicalCondition}
                        onChange={(e) => handleInputChange("medicalCondition", e.target.value)}
                        className="border-gray-300 focus:border-red-500"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Hospital & Location */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">Hospital & Location Details</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="hospitalName" className="flex items-center">
                        <MapPin className="h-4 w-4 mr-2 text-green-600" />
                        Hospital Name *
                      </Label>
                      <Input
                        id="hospitalName"
                        placeholder="Enter hospital name"
                        value={formData.hospitalName}
                        onChange={(e) => handleInputChange("hospitalName", e.target.value)}
                        className="border-gray-300 focus:border-red-500"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="location">Location/Area in Kanpur *</Label>
                      <Input
                        id="location"
                        placeholder="e.g., Civil Lines, Swaroop Nagar"
                        value={formData.location}
                        onChange={(e) => handleInputChange("location", e.target.value)}
                        className="border-gray-300 focus:border-red-500"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Urgency Level */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">Urgency Level</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {urgencyLevels.map(level => (
                      <label key={level.value} className="cursor-pointer">
                        <input
                          type="radio"
                          name="urgencyLevel"
                          value={level.value}
                          checked={formData.urgencyLevel === level.value}
                          onChange={(e) => handleInputChange("urgencyLevel", e.target.value)}
                          className="sr-only"
                        />
                        <div className={`p-4 rounded-lg border-2 transition-all ${
                          formData.urgencyLevel === level.value 
                            ? `${level.color} border-transparent transform scale-105 shadow-lg` 
                            : 'border-gray-200 hover:border-gray-300 bg-white'
                        }`}>
                          <div className="flex items-center">
                            <Clock className="h-5 w-5 mr-2" />
                            <span className="font-medium text-sm">{level.label}</span>
                          </div>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Contact Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">Contact Information</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="requesterName">Your Name *</Label>
                      <Input
                        id="requesterName"
                        placeholder="Your full name"
                        value={formData.requesterName}
                        onChange={(e) => handleInputChange("requesterName", e.target.value)}
                        className="border-gray-300 focus:border-red-500"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="relationship">Relationship to Patient *</Label>
                      <select
                        id="relationship"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                        value={formData.relationship}
                        onChange={(e) => handleInputChange("relationship", e.target.value)}
                        required
                      >
                        <option value="">Select relationship</option>
                        <option value="self">Self</option>
                        <option value="parent">Parent</option>
                        <option value="spouse">Spouse</option>
                        <option value="child">Child</option>
                        <option value="sibling">Sibling</option>
                        <option value="relative">Relative</option>
                        <option value="friend">Friend</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="contactNumber" className="flex items-center">
                        <Phone className="h-4 w-4 mr-2 text-blue-600" />
                        Primary Contact *
                      </Label>
                      <Input
                        id="contactNumber"
                        placeholder="Your mobile number"
                        value={formData.contactNumber}
                        onChange={(e) => handleInputChange("contactNumber", e.target.value)}
                        className="border-gray-300 focus:border-red-500"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="emergencyContact">Emergency Contact</Label>
                      <Input
                        id="emergencyContact"
                        placeholder="Alternative contact number"
                        value={formData.emergencyContact}
                        onChange={(e) => handleInputChange("emergencyContact", e.target.value)}
                        className="border-gray-300 focus:border-red-500"
                      />
                    </div>
                  </div>
                </div>

                {/* Additional Notes */}
                <div className="space-y-2">
                  <Label htmlFor="additionalNotes">Additional Notes</Label>
                  <Textarea
                    id="additionalNotes"
                    placeholder="Any additional information that might help donors (e.g., specific time requirements, special instructions)"
                    value={formData.additionalNotes}
                    onChange={(e) => handleInputChange("additionalNotes", e.target.value)}
                    className="border-gray-300 focus:border-red-500 min-h-[100px]"
                  />
                </div>

                {/* Submit Button */}
                <div className="pt-6">
                  <Button 
                    type="submit" 
                    className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white text-lg py-4 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                  >
                    <Send className="h-5 w-5 mr-2" />
                    Submit Blood Request
                  </Button>
                  <p className="text-center text-sm text-gray-600 mt-3">
                    Our system will immediately notify nearby verified donors
                  </p>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
