
import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Navigation, Clock, Heart } from "lucide-react";

// Kanpur-specific blood donation centers and hospitals
const kanpurLocations = [
  {
    id: 1,
    name: "GSVM Medical College",
    type: "Government Hospital",
    address: "GT Road, Kanpur, Uttar Pradesh 208002",
    phone: "+91-512-255-5555",
    coordinates: [26.4499, 80.3319],
    bloodBank: true,
    image: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=300&h=200&fit=crop",
    timings: "24/7 Emergency",
    speciality: "Trauma & Blood Bank"
  },
  {
    id: 2,
    name: "Regency Hospital",
    type: "Private Hospital",
    address: "14/142, Civil Lines, Kanpur, Uttar Pradesh 208001",
    phone: "+91-512-250-0000",
    coordinates: [26.4670, 80.3502],
    bloodBank: true,
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=300&h=200&fit=crop",
    timings: "24/7",
    speciality: "Multi-specialty & Blood Bank"
  },
  {
    id: 3,
    name: "LLR Hospital (Lala Lajpat Rai Hospital)",
    type: "Government Hospital",
    address: "Gwaltoli, Kanpur, Uttar Pradesh 208001",
    phone: "+91-512-230-1234",
    coordinates: [26.4715, 80.3254],
    bloodBank: true,
    image: "https://images.unsplash.com/photo-1504813184591-01572f98c85f?w=300&h=200&fit=crop",
    timings: "24/7",
    speciality: "General Medicine & Blood Bank"
  },
  {
    id: 4,
    name: "Red Cross Blood Bank Kanpur",
    type: "Blood Bank",
    address: "Mall Road, Kanpur, Uttar Pradesh 208001",
    phone: "+91-512-253-2000",
    coordinates: [26.4619, 80.3235],
    bloodBank: true,
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=300&h=200&fit=crop",
    timings: "9 AM - 6 PM",
    speciality: "Voluntary Blood Donation"
  },
  {
    id: 5,
    name: "Rama Medical College",
    type: "Private Medical College",
    address: "Mandhana, Kanpur, Uttar Pradesh 209217",
    phone: "+91-512-289-0000",
    coordinates: [26.3894, 80.2336],
    bloodBank: true,
    image: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=300&h=200&fit=crop",
    timings: "24/7",
    speciality: "Teaching Hospital & Blood Bank"
  },
  {
    id: 6,
    name: "SRL Diagnostics Kanpur",
    type: "Path Lab",
    address: "Civil Lines, Kanpur, Uttar Pradesh 208001",
    phone: "+91-512-260-5000",
    coordinates: [26.4691, 80.3421],
    bloodBank: false,
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=300&h=200&fit=crop",
    timings: "7 AM - 9 PM",
    speciality: "Blood Testing & Diagnostics"
  }
];

export const LocationMap = () => {
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [userLocation, setUserLocation] = useState(null);
  const mapRef = useRef(null);

  useEffect(() => {
    // Get user's current location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          console.log("Error getting location:", error);
          // Default to Kanpur center if location access denied
          setUserLocation({ lat: 26.4499, lng: 80.3319 });
        }
      );
    }
  }, []);

  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Radius of the earth in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    const d = R * c; // Distance in km
    return d.toFixed(1);
  };

  const getDirections = (location) => {
    const destination = `${location.coordinates[0]},${location.coordinates[1]}`;
    const url = `https://www.google.com/maps/dir/?api=1&destination=${destination}&travelmode=driving`;
    window.open(url, '_blank');
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-8">
        <MapPin className="h-16 w-16 text-red-600 mx-auto mb-4" />
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Blood Donation Centers in Kanpur
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Find the nearest hospitals, blood banks, and diagnostic centers in Kanpur, Uttar Pradesh 
          for blood donation and testing services.
        </p>
      </div>

      {/* Map Placeholder - Interactive Map would require actual map API */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Navigation className="h-5 w-5 text-red-600" />
            Interactive Map - Kanpur Blood Donation Centers
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="bg-gradient-to-br from-green-100 to-blue-100 h-96 rounded-lg flex items-center justify-center relative overflow-hidden">
            <div className="text-center z-10">
              <MapPin className="h-16 w-16 text-red-600 mx-auto mb-4" />
              <p className="text-gray-700 font-medium">Interactive Map Integration</p>
              <p className="text-gray-600 text-sm">
                Connect with Google Maps API or Mapbox for live navigation
              </p>
            </div>
            {/* Decorative map elements */}
            <div className="absolute inset-0 opacity-20">
              {kanpurLocations.slice(0, 4).map((location, index) => (
                <div
                  key={location.id}
                  className="absolute bg-red-500 rounded-full w-4 h-4 transform -translate-x-2 -translate-y-2"
                  style={{
                    left: `${20 + index * 20}%`,
                    top: `${30 + index * 15}%`,
                  }}
                />
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Location Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {kanpurLocations.map((location) => (
          <Card key={location.id} className="hover:shadow-lg transition-all duration-300 transform hover:scale-105">
            <CardContent className="p-0">
              <img 
                src={location.image} 
                alt={location.name}
                className="w-full h-48 object-cover rounded-t-lg"
              />
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-1">{location.name}</h3>
                    <Badge 
                      className={`mb-2 text-xs ${
                        location.type === 'Blood Bank' 
                          ? 'bg-red-100 text-red-800 border-red-200'
                          : location.type === 'Path Lab'
                          ? 'bg-blue-100 text-blue-800 border-blue-200'
                          : 'bg-green-100 text-green-800 border-green-200'
                      }`}
                    >
                      {location.type}
                    </Badge>
                    {location.bloodBank && (
                      <Badge className="bg-red-100 text-red-800 border-red-200 text-xs">
                        <Heart className="h-3 w-3 mr-1" />
                        Blood Bank Available
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-start text-gray-600 text-sm">
                    <MapPin className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0" />
                    <span>{location.address}</span>
                  </div>
                  <div className="flex items-center text-gray-600 text-sm">
                    <Phone className="h-4 w-4 mr-2" />
                    <span>{location.phone}</span>
                  </div>
                  <div className="flex items-center text-gray-600 text-sm">
                    <Clock className="h-4 w-4 mr-2" />
                    <span>{location.timings}</span>
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-sm text-gray-600">
                    <strong>Speciality:</strong> {location.speciality}
                  </p>
                  {userLocation && (
                    <p className="text-sm text-gray-600 mt-1">
                      <strong>Distance:</strong> ~{calculateDistance(
                        userLocation.lat, 
                        userLocation.lng, 
                        location.coordinates[0], 
                        location.coordinates[1]
                      )} km away
                    </p>
                  )}
                </div>

                <div className="flex gap-2">
                  <Button 
                    size="sm" 
                    className="flex-1 bg-red-600 hover:bg-red-700"
                    onClick={() => window.open(`tel:${location.phone}`)}
                  >
                    Call Now
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="flex-1"
                    onClick={() => getDirections(location)}
                  >
                    <Navigation className="h-4 w-4 mr-1" />
                    Directions
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Emergency Contact Section */}
      <Card className="mt-8 bg-red-50 border-red-200">
        <CardContent className="p-6">
          <div className="text-center">
            <h3 className="text-xl font-bold text-red-900 mb-4">Emergency Blood Requirement?</h3>
            <p className="text-red-800 mb-4">
              For urgent blood requirements in Kanpur, contact these 24/7 emergency numbers:
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-red-600 hover:bg-red-700">
                <Phone className="h-4 w-4 mr-2" />
                GSVM: +91-512-255-5555
              </Button>
              <Button className="bg-red-600 hover:bg-red-700">
                <Phone className="h-4 w-4 mr-2" />
                Red Cross: +91-512-253-2000
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
