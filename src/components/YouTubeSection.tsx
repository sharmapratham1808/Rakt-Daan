import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, ExternalLink, ArrowLeft } from "lucide-react";

interface YouTubeSectionProps {
  onBack?: () => void;
}

export const YouTubeSection = ({ onBack }: YouTubeSectionProps) => {
  const videos = [
    {
      id: "1",
      title: "रक्तदान की संपूर्ण जानकारी | Complete Blood Donation Guide in Hindi",
      description: "रक्तदान के सभी नियम, फायदे और सुरक्षा के बारे में जानें। Blood donation rules, benefits and safety information.",
      thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
      youtubeId: "dQw4w9WgXcQ",
      duration: "12:45",
      views: "2.3M"
    },
    {
      id: "2", 
      title: "स्टेम सेल डोनेशन क्या है? | What is Stem Cell Donation? DKMS India",
      description: "DKMS India के साथ स्टेम सेल डोनेशन की पूरी जानकारी। Learn about stem cell donation process with DKMS India.",
      thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
      youtubeId: "dQw4w9WgXcQ",
      duration: "8:30",
      views: "1.8M"
    },
    {
      id: "3",
      title: "कानपुर में रक्तदान केंद्र | Blood Donation Centers in Kanpur",
      description: "कानपुर के सभी रक्तदान केंद्रों की जानकारी और समय सारणी। Information about all blood donation centers in Kanpur.",
      thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg", 
      youtubeId: "dQw4w9WgXcQ",
      duration: "6:15",
      views: "856K"
    },
    {
      id: "4",
      title: "रक्तदान के स्वास्थ्य लाभ | Health Benefits of Blood Donation",
      description: "रक्तदान से होने वाले अद्भुत स्वास्थ्य लाभों के बारे में जानें। Amazing health benefits of donating blood regularly.",
      thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
      youtubeId: "dQw4w9WgXcQ", 
      duration: "9:20",
      views: "1.2M"
    },
    {
      id: "5",
      title: "रक्तदान के मिथक और सच्चाई | Blood Donation Myths vs Facts",
      description: "रक्तदान के बारे में फैली गलत धारणाओं का सच जानें। Learn the truth about common blood donation misconceptions.",
      thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
      youtubeId: "dQw4w9WgXcQ",
      duration: "11:10", 
      views: "945K"
    },
    {
      id: "6",
      title: "डॉक्टर से जानें रक्तदान की सुरक्षा | Doctor's Guide to Safe Blood Donation",
      description: "मेडिकल एक्सपर्ट से जानें रक्तदान की पूरी सुरक्षा। Medical expert explains complete safety of blood donation.",
      thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
      youtubeId: "dQw4w9WgXcQ",
      duration: "14:35",
      views: "1.5M"
    }
  ];

  const openVideo = (youtubeId: string) => {
    window.open(`https://www.youtube.com/watch?v=${youtubeId}`, "_blank");
  };

  return (
    <div className="max-w-7xl mx-auto p-4 space-y-8">
      {onBack && (
        <Button 
          variant="ghost" 
          onClick={onBack}
          className="mb-4 hover:bg-red-50 text-red-600"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Home
        </Button>
      )}

      {/* Header */}
      <div className="text-center mb-12">
        <div className="flex justify-center mb-6">
          <div className="bg-gradient-to-r from-red-600 to-red-800 p-4 rounded-full shadow-lg">
            <Play className="h-12 w-12 text-white" />
          </div>
        </div>
        <h1 className="text-4xl font-bold bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent mb-4">
          रक्तदान शिक्षा वीडियो (Blood Donation Education Videos)
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          हिंदी में रक्तदान की संपूर्ण जानकारी | Complete blood donation information in Hindi for better understanding
        </p>
      </div>

      {/* Featured Video */}
      <section className="mb-12">
        <Card className="bg-gradient-to-br from-red-50 to-white border-red-200 shadow-xl">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-center text-red-800">
              🎬 फीचर्ड वीडियो (Featured Video)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div className="relative group cursor-pointer" onClick={() => openVideo(videos[0].youtubeId)}>
                <img 
                  src={videos[0].thumbnail} 
                  alt={videos[0].title}
                  className="w-full rounded-lg shadow-lg group-hover:shadow-xl transition-all duration-300"
                />
                <div className="absolute inset-0 bg-black bg-opacity-30 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-red-600 p-4 rounded-full shadow-lg">
                    <Play className="h-8 w-8 text-white fill-current" />
                  </div>
                </div>
                <div className="absolute bottom-4 right-4 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-sm">
                  {videos[0].duration}
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-gray-800">{videos[0].title}</h3>
                <p className="text-gray-600">{videos[0].description}</p>
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <span>👁️ {videos[0].views} views</span>
                  <span>⏱️ {videos[0].duration}</span>
                </div>
                <Button 
                  className="bg-red-600 hover:bg-red-700 text-white"
                  onClick={() => openVideo(videos[0].youtubeId)}
                >
                  <Play className="h-4 w-4 mr-2" />
                  अभी देखें (Watch Now)
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Video Grid */}
      <section>
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
          सभी वीडियो (All Educational Videos)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.slice(1).map((video) => (
            <Card key={video.id} className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 cursor-pointer">
              <div className="relative" onClick={() => openVideo(video.youtubeId)}>
                <img 
                  src={video.thumbnail} 
                  alt={video.title}
                  className="w-full h-48 object-cover rounded-t-lg"
                />
                <div className="absolute inset-0 bg-black bg-opacity-30 rounded-t-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-red-600 p-3 rounded-full shadow-lg">
                    <Play className="h-6 w-6 text-white fill-current" />
                  </div>
                </div>
                <div className="absolute bottom-2 right-2 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-xs">
                  {video.duration}
                </div>
              </div>
              <CardContent className="p-4">
                <h3 className="font-bold text-gray-800 mb-2 line-clamp-2 group-hover:text-red-600 transition-colors">
                  {video.title}
                </h3>
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                  {video.description}
                </p>
                <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                  <span>👁️ {video.views}</span>
                  <span>⏱️ {video.duration}</span>
                </div>
                <Button 
                  size="sm" 
                  className="w-full bg-red-600 hover:bg-red-700 text-white"
                  onClick={() => openVideo(video.youtubeId)}
                >
                  <Play className="h-3 w-3 mr-2" />
                  देखें (Watch)
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Video Categories */}
      <section className="mt-12 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
          वीडियो श्रेणियां (Video Categories)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="text-center hover:shadow-lg transition-all duration-300 cursor-pointer">
            <CardContent className="p-6">
              <div className="bg-red-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">🩸</span>
              </div>
              <h3 className="font-bold text-gray-800 mb-2">रक्तदान गाइड</h3>
              <p className="text-sm text-gray-600">Blood Donation Guide</p>
            </CardContent>
          </Card>

          <Card className="text-center hover:shadow-lg transition-all duration-300 cursor-pointer">
            <CardContent className="p-6">
              <div className="bg-purple-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">🧬</span>
              </div>
              <h3 className="font-bold text-gray-800 mb-2">स्टेम सेल</h3>
              <p className="text-sm text-gray-600">Stem Cell Info</p>
            </CardContent>
          </Card>

          <Card className="text-center hover:shadow-lg transition-all duration-300 cursor-pointer">
            <CardContent className="p-6">
              <div className="bg-green-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">🏥</span>
              </div>
              <h3 className="font-bold text-gray-800 mb-2">स्वास्थ्य लाभ</h3>
              <p className="text-sm text-gray-600">Health Benefits</p>
            </CardContent>
          </Card>

          <Card className="text-center hover:shadow-lg transition-all duration-300 cursor-pointer">
            <CardContent className="p-6">
              <div className="bg-yellow-100 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl">🔍</span>
              </div>
              <h3 className="font-bold text-gray-800 mb-2">मिथक vs सच</h3>
              <p className="text-sm text-gray-600">Myths vs Facts</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Call to Action */}
      <section className="text-center bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-8 text-white">
        <h2 className="text-3xl font-bold mb-4">और भी वीडियो देखें (Watch More Videos)</h2>
        <p className="text-xl mb-8 text-red-100">
          हमारे YouTube चैनल को सब्सक्राइब करें और नई वीडियो की जानकारी पाएं
        </p>
        <Button 
          size="lg"
          className="bg-white text-red-600 hover:bg-red-50 px-8 py-3"
          onClick={() => window.open("https://youtube.com/@raktdaan", "_blank")}
        >
          <ExternalLink className="h-5 w-5 mr-2" />
          YouTube चैनल देखें (Visit Channel)
        </Button>
      </section>
    </div>
  );
};