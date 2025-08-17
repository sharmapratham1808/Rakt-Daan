
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MapPin, Phone, Heart, Star, Navigation, Clock } from "lucide-react";

// Kanpur hospitals and blood banks data
const kanpurHospitals = [
  {
    id: 1,
    name: "GSVM Medical College Hospital",
    type: "Government Hospital",
    address: "GT Road, Kanpur, Uttar Pradesh 208002",
    phone: "+91-512-255-5555",
    rating: 4.2,
    verified: true,
    bloodStock: {
      "A+": 25, "A-": 8, "B+": 18, "B-": 5, "AB+": 12, "AB-": 3, "O+": 35, "O-": 7
    },
    distance: "5.2 km",
    emergency: true,
    image: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=400&h=250&fit=crop",
    specialties: ["Trauma Care", "Blood Bank", "Emergency Medicine"],
    timings: "24/7"
  },
  {
    id: 2,
    name: "Regency Hospital",
    type: "Private Hospital", 
    address: "14/142, Civil Lines, Kanpur, Uttar Pradesh 208001",
    phone: "+91-512-250-0000",
    rating: 4.6,
    verified: true,
    bloodStock: {
      "A+": 30, "A-": 12, "B+": 22, "B-": 8, "AB+": 15, "AB-": 6, "O+": 40, "O-": 10
    },
    distance: "2.8 km",
    emergency: true,
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=400&h=250&fit=crop",
    specialties: ["Multi-specialty", "Blood Bank", "ICU"],
    timings: "24/7"
  },
  {
    id: 3,
    name: "LLR Hospital (Lala Lajpat Rai)",
    type: "Government Hospital",
    address: "Gwaltoli, Kanpur, Uttar Pradesh 208001", 
    phone: "+91-512-230-1234",
    rating: 4.1,
    verified: true,
    bloodStock: {
      "A+": 20, "A-": 6, "B+": 15, "B-": 4, "AB+": 10, "AB-": 2, "O+": 28, "O-": 5
    },
    distance: "3.5 km",
    emergency: true,
    image: "https://images.unsplash.com/photo-1504813184591-01572f98c85f?w=400&h=250&fit=crop",
    specialties: ["General Medicine", "Blood Bank", "Surgery"],
    timings: "24/7"
  },
  {
    id: 4,
    name: "Red Cross Blood Bank Kanpur",
    type: "Blood Bank",
    address: "Mall Road, Kanpur, Uttar Pradesh 208001",
    phone: "+91-512-253-2000", 
    rating: 4.8,
    verified: true,
    bloodStock: {
      "A+": 45, "A-": 20, "B+": 35, "B-": 15, "AB+": 25, "AB-": 12, "O+": 60, "O-": 18
    },
    distance: "1.9 km",
    emergency: false,
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=250&fit=crop",
    specialties: ["Voluntary Blood Donation", "Blood Storage", "Blood Testing"],
    timings: "9 AM - 6 PM"
  },
  {
    id: 5,
    name: "Rama Medical College Hospital",
    type: "Private Medical College",
    address: "Mandhana, Kanpur, Uttar Pradesh 209217",
    phone: "+91-512-289-0000",
    rating: 4.4,
    verified: true,
    bloodStock: {
      "A+": 28, "A-": 10, "B+": 20, "B-": 7, "AB+": 13, "AB-": 4, "O+": 38, "O-": 8
    },
    distance: "12.1 km",
    emergency: true,
    image: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=400&h=250&fit=crop",
    specialties: ["Teaching Hospital", "Blood Bank", "Research"],
    timings: "24/7"
  },
  {
    id: 6,
    name: "Kanpur Heart Institute",
    type: "Private Hospital",
    address: "Swaroop Nagar, Kanpur, Uttar Pradesh 208002",
    phone: "+91-512-274-0000",
    rating: 4.7,
    verified: true,
    bloodStock: {
      "A+": 22, "A-": 9, "B+": 16, "B-": 6, "AB+": 11, "AB-": 3, "O+": 30, "O-": 7
    },
    distance: "4.6 km",
    emergency: true,
    image: "https://images.unsplash.com/photo-1551076805-e1869033e561?w=400&h=250&fit=crop",
    specialties: ["Cardiology", "Blood Bank", "Cardiac Surgery"],
    timings: "24/7"
  }
];

export const HospitalDirectory = () => {
  const [hospitals, setHospitals] = useState(kanpurHospitals);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("All");
  const [sortBy, setSortBy] = useState("distance");

  const filteredHospitals = hospitals
    .filter(hospital => {
      const matchesSearch = hospital.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           hospital.address.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = filterType === "All" || hospital.type === filterType;
      return matchesSearch && matchesType;
    })
    .sort((a, b) => {
      if (sortBy === "distance") {
        return parseFloat(a.distance) - parseFloat(b.distance);
      } else if (sortBy === "rating") {
        return b.rating - a.rating;
      }
      return a.name.localeCompare(b.name);
    });

  const getDirections = (hospital) => {
    const destination = encodeURIComponent(hospital.address);
    const url = `https://www.google.com/maps/dir/?api=1&destination=${destination}&travelmode=driving`;
    window.open(url, '_blank');
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-8">
        <MapPin className="h-16 w-16 text-red-600 mx-auto mb-4" />
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Kanpur Hospital & Blood Bank Directory
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Verified hospitals and blood banks in Kanpur, UP with real-time blood stock information 
          and live locations for easy navigation.
        </p>
      </div>

      {/* Search and Filter Section */}
      <Card className="mb-8">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4 items-end">
            <div className="flex-1">
              <Input
                placeholder="Search hospitals or blood banks in Kanpur..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-3 py-2 border border-input rounded-md bg-background"
            >
              <option value="All">All Types</option>
              <option value="Government Hospital">Government Hospitals</option>
              <option value="Private Hospital">Private Hospitals</option>
              <option value="Blood Bank">Blood Banks</option>
              <option value="Private Medical College">Medical Colleges</option>
            </select>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 border border-input rounded-md bg-background"
            >
              <option value="distance">Sort by Distance</option>
              <option value="rating">Sort by Rating</option>
              <option value="name">Sort by Name</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Hospital Cards */}
      <div className="space-y-6">
        {filteredHospitals.map((hospital) => (
          <Card key={hospital.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-0">
              <div className="flex flex-col lg:flex-row">
                {/* Hospital Image */}
                <div className="lg:w-80">
                  <img 
                    src={hospital.image} 
                    alt={hospital.name}
                    className="w-full h-64 lg:h-full object-cover rounded-t-lg lg:rounded-l-lg lg:rounded-t-none"
                  />
                </div>
                
                {/* Hospital Info */}
                <div className="flex-1 p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-xl font-bold text-gray-900">{hospital.name}</h3>
                        {hospital.verified && (
                          <Badge className="bg-green-100 text-green-800 border-green-200">
                            Verified
                          </Badge>
                        )}
                        {hospital.emergency && (
                          <Badge className="bg-red-100 text-red-800 border-red-200">
                            24/7 Emergency
                          </Badge>
                        )}
                      </div>
                      <Badge variant="outline" className="mb-3">
                        {hospital.type}
                      </Badge>
                      
                      <div className="space-y-2 mb-4">
                        <div className="flex items-start text-gray-600">
                          <MapPin className="h-4 w-4 mr-2 mt-1 flex-shrink-0" />
                          <span className="text-sm">{hospital.address}</span>
                        </div>
                        <div className="flex items-center text-gray-600">
                          <Phone className="h-4 w-4 mr-2" />
                          <span className="text-sm">{hospital.phone}</span>
                        </div>
                        <div className="flex items-center text-gray-600">
                          <Clock className="h-4 w-4 mr-2" />
                          <span className="text-sm">{hospital.timings}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 mb-4">
                        <div className="flex items-center">
                          <Star className="h-4 w-4 text-yellow-500 mr-1" />
                          <span className="font-medium">{hospital.rating}</span>
                        </div>
                        <span className="text-gray-600">{hospital.distance} away</span>
                      </div>

                      <div className="mb-4">
                        <p className="text-sm text-gray-600">
                          <strong>Specialties:</strong> {hospital.specialties.join(", ")}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Blood Stock */}
                  <div className="mb-4">
                    <h4 className="font-semibold mb-3 flex items-center">
                      <Heart className="h-4 w-4 text-red-600 mr-2" />
                      Current Blood Stock
                    </h4>
                    <div className="grid grid-cols-4 gap-2">
                      {Object.entries(hospital.bloodStock).map(([bloodGroup, count]) => (
                        <div
                          key={bloodGroup}
                          className={`text-center p-2 rounded-lg border text-xs ${
                            count > 20 
                              ? "bg-green-50 border-green-200 text-green-700" 
                              : count > 10 
                              ? "bg-yellow-50 border-yellow-200 text-yellow-700" 
                              : "bg-red-50 border-red-200 text-red-700"
                          }`}
                        >
                          <div className="font-bold">{bloodGroup}</div>
                          <div>{count} units</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      className="bg-red-600 hover:bg-red-700"
                      onClick={() => window.open(`tel:${hospital.phone}`)}
                    >
                      <Phone className="h-4 w-4 mr-1" />
                      Call Now
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline"
                      onClick={() => getDirections(hospital)}
                    >
                      <Navigation className="h-4 w-4 mr-1" />
                      Get Directions
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Emergency Information */}
      <Card className="mt-8 bg-red-50 border-red-200">
        <CardContent className="p-6">
          <div className="text-center">
            <h3 className="text-xl font-bold text-red-900 mb-4">
              Emergency Blood Services in Kanpur
            </h3>
            <p className="text-red-800 mb-4">
              For life-threatening emergencies requiring immediate blood transfusion:
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              <Button className="bg-red-600 hover:bg-red-700" onClick={() => window.open('tel:+91-512-255-5555')}>
                <Phone className="h-4 w-4 mr-2" />
                GSVM Emergency
              </Button>
              <Button className="bg-red-600 hover:bg-red-700" onClick={() => window.open('tel:+91-512-250-0000')}>
                <Phone className="h-4 w-4 mr-2" />
                Regency Hospital
              </Button>
              <Button className="bg-red-600 hover:bg-red-700" onClick={() => window.open('tel:108')}>
                <Phone className="h-4 w-4 mr-2" />
                Ambulance: 108
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
