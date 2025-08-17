import { Heart, Mail, Phone, MapPin, Twitter, Instagram, Linkedin, Youtube } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Heart className="h-8 w-8 text-red-500" />
              <span className="text-2xl font-bold">Rakt Daan</span>
            </div>
            <p className="text-gray-300">
              Connecting blood donors with those in need through simple, secure, and trusted platform.
            </p>
            <div className="flex space-x-4">
              <a href="https://twitter.com/raktdaan" className="hover:text-red-500 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="https://instagram.com/raktdaan" className="hover:text-red-500 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="https://linkedin.com/company/raktdaan" className="hover:text-red-500 transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="https://youtube.com/@raktdaan" className="hover:text-red-500 transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#donate" className="hover:text-white">Become a Donor</a></li>
              <li><a href="#request" className="hover:text-white">Request Blood</a></li>
              <li><a href="#hospitals" className="hover:text-white">Find Hospitals</a></li>
              <li><a href="#rewards" className="hover:text-white">Rewards Store</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <div className="space-y-2 text-gray-300">
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span>support@raktdaan.org</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>+1-800-BLOOD-HELP</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span>Global Platform</span>
              </div>
            </div>
          </div>

          {/* Mission */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Our Mission</h3>
            <p className="text-gray-300 text-sm">
              To create a transparent, secure, and rewarding ecosystem for blood donation 
              using simple technology, connecting donors with those in need across India.
            </p>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Rakt Daan. Trusted Blood Donation Platform. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
