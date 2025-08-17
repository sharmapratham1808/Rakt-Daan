
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Heart, MapPin, Calendar, User, Phone } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Mock data for blood requests
const mockRequests = [
  {
    id: 1,
    patientName: "John Doe",
    bloodType: "O-",
    unitsNeeded: 2,
    urgency: "critical",
    hospitalName: "City General Hospital",
    location: "New York, NY",
    requiredBy: "2024-01-15T18:00",
    contactNumber: "+1-555-0123",
    postedAt: "2024-01-14T10:30",
    status: "active"
  },
  {
    id: 2,
    patientName: "Sarah Johnson",
    bloodType: "A+",
    unitsNeeded: 1,
    urgency: "urgent",
    hospitalName: "Metro Medical Center",
    location: "Los Angeles, CA",
    requiredBy: "2024-01-17T12:00",
    contactNumber: "+1-555-0456",
    postedAt: "2024-01-14T14:15",
    status: "active"
  },
  {
    id: 3,
    patientName: "Mike Wilson",
    bloodType: "B+",
    unitsNeeded: 3,
    urgency: "moderate",
    hospitalName: "Regional Healthcare",
    location: "Chicago, IL",
    requiredBy: "2024-01-20T09:00",
    contactNumber: "+1-555-0789",
    postedAt: "2024-01-13T16:45",
    status: "active"
  }
];

export const BloodRequests = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [bloodTypeFilter, setBloodTypeFilter] = useState("");
  const [urgencyFilter, setUrgencyFilter] = useState("");
  const [locationFilter, setLocationFilter] = useState("");

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case "critical":
        return "bg-red-100 text-red-800 border-red-200";
      case "urgent":
        return "bg-orange-100 text-orange-800 border-orange-200";
      case "moderate":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getUrgencyText = (urgency: string) => {
    switch (urgency) {
      case "critical":
        return "Critical (24h)";
      case "urgent":
        return "Urgent (3 days)";
      case "moderate":
        return "Moderate (1 week)";
      default:
        return urgency;
    }
  };

  const handleRespond = (requestId: number) => {
    toast({
      title: "Response Sent",
      description: "Your response has been sent to the hospital. They will contact you shortly with donation details.",
    });
  };

  const filteredRequests = mockRequests.filter(request => {
    return (
      request.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.hospitalName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.location.toLowerCase().includes(searchTerm.toLowerCase())
    ) &&
    (bloodTypeFilter === "" || request.bloodType === bloodTypeFilter) &&
    (urgencyFilter === "" || request.urgency === urgencyFilter) &&
    (locationFilter === "" || request.location.toLowerCase().includes(locationFilter.toLowerCase()));
  });

  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-8">
        <Heart className="h-16 w-16 text-red-600 mx-auto mb-4" />
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Blood Requests</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Browse active blood requests in your area and respond to help save lives. All requests are verified and securely managed.
        </p>
      </div>

      {/* Filters */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Filter Requests</CardTitle>
          <CardDescription>
            Use filters to find blood requests that match your criteria
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-4 gap-4">
            <div>
              <Input
                placeholder="Search by name, hospital, or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div>
              <Select onValueChange={setBloodTypeFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Blood Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All Types</SelectItem>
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
              <Select onValueChange={setUrgencyFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Urgency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All Urgencies</SelectItem>
                  <SelectItem value="critical">Critical</SelectItem>
                  <SelectItem value="urgent">Urgent</SelectItem>
                  <SelectItem value="moderate">Moderate</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Input
                placeholder="Location filter..."
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Request Cards */}
      <div className="grid gap-6">
        {filteredRequests.length === 0 ? (
          <Card>
            <CardContent className="text-center py-12">
              <Heart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No requests found</h3>
              <p className="text-gray-500">Try adjusting your filters to see more blood requests.</p>
            </CardContent>
          </Card>
        ) : (
          filteredRequests.map((request) => (
            <Card key={request.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="flex items-center space-x-2">
                      <User className="h-5 w-5 text-gray-600" />
                      <span>{request.patientName}</span>
                    </CardTitle>
                    <CardDescription className="flex items-center space-x-4 mt-2">
                      <span className="flex items-center space-x-1">
                        <MapPin className="h-4 w-4" />
                        <span>{request.hospitalName}, {request.location}</span>
                      </span>
                    </CardDescription>
                  </div>
                  <Badge className={getUrgencyColor(request.urgency)}>
                    {getUrgencyText(request.urgency)}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                  <div className="text-center p-4 bg-red-50 rounded-lg">
                    <div className="text-2xl font-bold text-red-600 mb-1">{request.bloodType}</div>
                    <div className="text-sm text-gray-600">Blood Type</div>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600 mb-1">{request.unitsNeeded}</div>
                    <div className="text-sm text-gray-600">Units Needed</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-sm font-bold text-green-600 mb-1">
                      {new Date(request.requiredBy).toLocaleDateString()}
                    </div>
                    <div className="text-sm text-gray-600">Required By</div>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <div className="text-sm font-bold text-purple-600 mb-1">
                      {new Date(request.postedAt).toLocaleDateString()}
                    </div>
                    <div className="text-sm text-gray-600">Posted</div>
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-2 text-gray-600">
                    <Phone className="h-4 w-4" />
                    <span className="text-sm">{request.contactNumber}</span>
                  </div>
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      className="border-red-200 text-red-600 hover:bg-red-50"
                    >
                      View Details
                    </Button>
                    <Button
                      onClick={() => handleRespond(request.id)}
                      className="bg-red-600 hover:bg-red-700 text-white"
                    >
                      I Can Donate
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Statistics */}
      <Card className="mt-8 bg-gradient-to-r from-red-600 to-red-700 text-white">
        <CardContent className="p-8">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold mb-2">{mockRequests.length}</div>
              <div className="text-red-100">Active Requests</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">12</div>
              <div className="text-red-100">Requests Fulfilled Today</div>
            </div>
            <div>
              <div className="text-3xl font-bold mb-2">847</div>
              <div className="text-red-100">Lives Saved This Month</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
