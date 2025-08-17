import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Heart, MapPin, Bell } from "lucide-react";

// Mock real-time blood availability data
const mockBloodData = [
  { bloodGroup: "A+", available: 45, required: 60, status: "Low", lastUpdated: "2 mins ago" },
  { bloodGroup: "A-", available: 12, required: 20, status: "Critical", lastUpdated: "1 min ago" },
  { bloodGroup: "B+", available: 38, required: 40, status: "Good", lastUpdated: "3 mins ago" },
  { bloodGroup: "B-", available: 8, required: 15, status: "Critical", lastUpdated: "1 min ago" },
  { bloodGroup: "AB+", available: 22, required: 25, status: "Good", lastUpdated: "4 mins ago" },
  { bloodGroup: "AB-", available: 5, required: 10, status: "Critical", lastUpdated: "2 mins ago" },
  { bloodGroup: "O+", available: 67, required: 80, status: "Good", lastUpdated: "1 min ago" },
  { bloodGroup: "O-", available: 15, required: 35, status: "Low", lastUpdated: "2 mins ago" },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "Critical": return "bg-red-100 text-red-800 border-red-200";
    case "Low": return "bg-yellow-100 text-yellow-800 border-yellow-200";
    case "Good": return "bg-green-100 text-green-800 border-green-200";
    default: return "bg-gray-100 text-gray-800 border-gray-200";
  }
};

export const BloodAvailabilityDashboard = () => {
  const [bloodData, setBloodData] = useState(mockBloodData);
  const [searchLocation, setSearchLocation] = useState("");
  const [selectedRadius, setSelectedRadius] = useState("5km");

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setBloodData(prevData => 
        prevData.map(item => ({
          ...item,
          available: Math.max(0, item.available + Math.floor(Math.random() * 6) - 3),
          lastUpdated: "Just now"
        }))
      );
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-8">
        <Heart className="h-16 w-16 text-red-600 mx-auto mb-4" />
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Live Blood Availability</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Real-time blood stock updates from nearby hospitals and blood banks. Find available blood groups in your area.
        </p>
      </div>

      {/* Search and Filter Section */}
      <Card className="mb-8">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4 items-end">
            <div className="flex-1">
              <label className="block text-sm font-medium mb-2">Search Location</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Enter city or area..."
                  value={searchLocation}
                  onChange={(e) => setSearchLocation(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Radius</label>
              <select 
                value={selectedRadius}
                onChange={(e) => setSelectedRadius(e.target.value)}
                className="px-3 py-2 border border-input rounded-md bg-background"
              >
                <option value="2km">2 km</option>
                <option value="5km">5 km</option>
                <option value="10km">10 km</option>
                <option value="20km">20 km</option>
              </select>
            </div>
            <Button className="bg-red-600 hover:bg-red-700">
              <Bell className="h-4 w-4 mr-2" />
              Set Alerts
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Blood Availability Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {bloodData.map((blood) => (
          <Card key={blood.bloodGroup} className="hover:shadow-lg transition-shadow">
            <CardHeader className="text-center pb-3">
              <CardTitle className="text-3xl font-bold text-red-600">
                {blood.bloodGroup}
              </CardTitle>
              <Badge className={getStatusColor(blood.status)}>
                {blood.status}
              </Badge>
            </CardHeader>
            <CardContent className="text-center">
              <div className="space-y-3">
                <div>
                  <div className="text-2xl font-bold text-green-600">
                    {blood.available}
                  </div>
                  <div className="text-sm text-gray-600">Units Available</div>
                </div>
                <div>
                  <div className="text-lg text-gray-700">
                    {blood.required}
                  </div>
                  <div className="text-sm text-gray-600">Units Required</div>
                </div>
                <div className="pt-2 border-t">
                  <div className="text-xs text-gray-500">
                    Updated: {blood.lastUpdated}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Stats */}
      <Card className="bg-gradient-to-r from-red-50 to-red-100 border-red-200">
        <CardContent className="p-6">
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-red-600 mb-2">24</div>
              <div className="text-red-700">Hospitals Connected</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-red-600 mb-2">156</div>
              <div className="text-red-700">Units Available Now</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-red-600 mb-2">89</div>
              <div className="text-red-700">Critical Requests</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
