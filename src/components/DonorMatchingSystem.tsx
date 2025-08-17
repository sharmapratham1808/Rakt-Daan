
import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, Clock, Heart, Users, Search, Filter } from "lucide-react";

interface DonorMatch {
  id: string;
  name: string;
  bloodGroup: string;
  distance: number;
  lastDonation: string;
  compatibility: number;
  urgencyScore: number;
  location: string;
  availabilityStatus: "Available" | "Recently Donated" | "Emergency Only";
  contactInfo: {
    phone: string;
    email: string;
  };
}

interface BloodRequest {
  id: string;
  patientName: string;
  bloodGroupRequired: string;
  urgencyLevel: "Low" | "Medium" | "High" | "Critical";
  hospital: string;
  location: string;
  unitsNeeded: number;
  medicalCondition: string;
  deadline: string;
}

const mockDonors: DonorMatch[] = [
  {
    id: "1",
    name: "Amit Sharma",
    bloodGroup: "O+",
    distance: 2.3,
    lastDonation: "2023-10-15",
    compatibility: 98,
    urgencyScore: 9.2,
    location: "Andheri West, Mumbai",
    availabilityStatus: "Available",
    contactInfo: { phone: "+91-9876543210", email: "amit@email.com" }
  },
  {
    id: "2",
    name: "Priya Reddy",
    bloodGroup: "O+",
    distance: 4.1,
    lastDonation: "2023-11-20",
    compatibility: 95,
    urgencyScore: 8.8,
    location: "Bandra East, Mumbai",
    availabilityStatus: "Available",
    contactInfo: { phone: "+91-9876543211", email: "priya@email.com" }
  },
  {
    id: "3",
    name: "Rajesh Kumar",
    bloodGroup: "O-",
    distance: 3.7,
    lastDonation: "2023-12-01",
    compatibility: 100,
    urgencyScore: 9.8,
    location: "Powai, Mumbai",
    availabilityStatus: "Emergency Only",
    contactInfo: { phone: "+91-9876543212", email: "rajesh@email.com" }
  }
];

const mockRequest: BloodRequest = {
  id: "REQ001",
  patientName: "Sarah Johnson",
  bloodGroupRequired: "O+",
  urgencyLevel: "High",
  hospital: "Apollo Hospital",
  location: "Andheri, Mumbai",
  unitsNeeded: 2,
  medicalCondition: "Emergency Surgery",
  deadline: "2024-01-15T18:00:00"
};

export const DonorMatchingSystem = () => {
  const [matches, setMatches] = useState<DonorMatch[]>([]);
  const [selectedRequest] = useState<BloodRequest>(mockRequest);
  const [isMatching, setIsMatching] = useState(false);
  const [filterDistance, setFilterDistance] = useState("10");
  const [filterAvailability, setFilterAvailability] = useState("all");

  useEffect(() => {
    // Simulate AI matching algorithm
    setIsMatching(true);
    setTimeout(() => {
      const filteredDonors = mockDonors.filter(donor => {
        const distanceMatch = donor.distance <= parseFloat(filterDistance);
        const availabilityMatch = filterAvailability === "all" || 
          (filterAvailability === "available" && donor.availabilityStatus === "Available");
        return distanceMatch && availabilityMatch;
      });
      
      // Sort by compatibility score and distance
      const sortedMatches = filteredDonors.sort((a, b) => {
        return (b.compatibility + (10 - b.distance) * 2) - (a.compatibility + (10 - a.distance) * 2);
      });
      
      setMatches(sortedMatches);
      setIsMatching(false);
    }, 2000);
  }, [filterDistance, filterAvailability]);

  const getUrgencyColor = (level: string) => {
    switch (level) {
      case "Critical": return "bg-red-100 text-red-800 border-red-200";
      case "High": return "bg-orange-100 text-orange-800 border-orange-200";
      case "Medium": return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "Low": return "bg-green-100 text-green-800 border-green-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getAvailabilityColor = (status: string) => {
    switch (status) {
      case "Available": return "bg-green-100 text-green-800 border-green-200";
      case "Recently Donated": return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "Emergency Only": return "bg-orange-100 text-orange-800 border-orange-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const handleContactDonor = (donor: DonorMatch) => {
    // Simulate contacting donor
    alert(`Contacting ${donor.name} at ${donor.contactInfo.phone}`);
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-8">
        <Users className="h-16 w-16 text-blue-600 mx-auto mb-4" />
        <h1 className="text-4xl font-bold text-gray-900 mb-4">AI Donor Matching System</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Advanced algorithm matches blood requests with optimal donors based on compatibility, proximity, and availability.
        </p>
      </div>

      {/* Current Request */}
      <Card className="mb-8 border-red-200 bg-red-50">
        <CardHeader>
          <CardTitle className="flex items-center text-red-900">
            <Heart className="h-5 w-5 mr-2" />
            Active Blood Request
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <div className="text-sm text-red-700">Patient</div>
              <div className="font-semibold text-red-900">{selectedRequest.patientName}</div>
            </div>
            <div>
              <div className="text-sm text-red-700">Blood Group</div>
              <Badge className="bg-red-200 text-red-800 border-red-300">
                {selectedRequest.bloodGroupRequired}
              </Badge>
            </div>
            <div>
              <div className="text-sm text-red-700">Urgency</div>
              <Badge className={getUrgencyColor(selectedRequest.urgencyLevel)}>
                {selectedRequest.urgencyLevel}
              </Badge>
            </div>
            <div>
              <div className="text-sm text-red-700">Deadline</div>
              <div className="font-semibold text-red-900">
                {new Date(selectedRequest.deadline).toLocaleString()}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Filters */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Filter className="h-5 w-5 mr-2" />
            Matching Filters
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Max Distance (km)</label>
              <Select value={filterDistance} onValueChange={setFilterDistance}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="5">5 km</SelectItem>
                  <SelectItem value="10">10 km</SelectItem>
                  <SelectItem value="25">25 km</SelectItem>
                  <SelectItem value="50">50 km</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Availability</label>
              <Select value={filterAvailability} onValueChange={setFilterAvailability}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Donors</SelectItem>
                  <SelectItem value="available">Available Only</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-end">
              <Button className="w-full bg-blue-600 hover:bg-blue-700">
                <Search className="h-4 w-4 mr-2" />
                Update Matches
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Matching Results */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Users className="h-5 w-5 mr-2" />
            Matched Donors ({matches.length} found)
          </CardTitle>
          <CardDescription>
            Ranked by compatibility, distance, and availability
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isMatching ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <div className="text-gray-600">AI is finding optimal matches...</div>
            </div>
          ) : (
            <div className="space-y-4">
              {matches.map((donor, index) => (
                <Card key={donor.id} className="border-l-4 border-l-blue-500">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center space-x-4 mb-4">
                          <div className="bg-blue-100 text-blue-600 rounded-full w-10 h-10 flex items-center justify-center font-bold">
                            #{index + 1}
                          </div>
                          <div>
                            <h3 className="text-lg font-semibold">{donor.name}</h3>
                            <div className="flex items-center space-x-2 text-sm text-gray-600">
                              <MapPin className="h-4 w-4" />
                              <span>{donor.location}</span>
                              <span>•</span>
                              <span>{donor.distance} km away</span>
                            </div>
                          </div>
                        </div>

                        <div className="grid md:grid-cols-4 gap-4 mb-4">
                          <div>
                            <div className="text-sm text-gray-600">Blood Group</div>
                            <Badge className="bg-red-100 text-red-800 border-red-200">
                              {donor.bloodGroup}
                            </Badge>
                          </div>
                          <div>
                            <div className="text-sm text-gray-600">Compatibility</div>
                            <div className="font-semibold text-green-600">{donor.compatibility}%</div>
                          </div>
                          <div>
                            <div className="text-sm text-gray-600">Last Donation</div>
                            <div className="font-medium">
                              {new Date(donor.lastDonation).toLocaleDateString()}
                            </div>
                          </div>
                          <div>
                            <div className="text-sm text-gray-600">Status</div>
                            <Badge className={getAvailabilityColor(donor.availabilityStatus)}>
                              {donor.availabilityStatus}
                            </Badge>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col space-y-2 ml-4">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-blue-600">
                            {donor.urgencyScore.toFixed(1)}
                          </div>
                          <div className="text-xs text-gray-600">Match Score</div>
                        </div>
                        <Button
                          onClick={() => handleContactDonor(donor)}
                          className="bg-red-600 hover:bg-red-700"
                          disabled={donor.availabilityStatus === "Recently Donated"}
                        >
                          Contact Donor
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
