import { Facebook, Twitter, Instagram, MapPin, Phone, Mail, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  return (
    <footer className="bg-automotive-dark text-white py-20 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-button opacity-5 rounded-full -translate-y-32 translate-x-32"></div>
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-accent opacity-5 rounded-full translate-y-24 -translate-x-24"></div>
      
      <div className="container mx-auto px-4 relative">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-2 space-y-6">
            <h3 className="text-3xl font-bold text-gradient-primary">
              AutoCare Pro
            </h3>
            <p className="text-gray-300 text-lg leading-relaxed max-w-md">
              Your trusted automotive service center providing expert care and reliable solutions 
              for over 15 years. We're committed to keeping you safe on the road.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-gray-300 hover:text-white hover:bg-primary transition-all duration-300 group">
                <Facebook className="h-5 w-5 group-hover:scale-110 transition-transform" />
              </a>
              <a href="#" className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-gray-300 hover:text-white hover:bg-primary transition-all duration-300 group">
                <Twitter className="h-5 w-5 group-hover:scale-110 transition-transform" />
              </a>
              <a href="#" className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-gray-300 hover:text-white hover:bg-primary transition-all duration-300 group">
                <Instagram className="h-5 w-5 group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>
          
          <div className="space-y-6">
            <h4 className="text-xl font-bold flex items-center space-x-2">
              <Wrench className="h-5 w-5 text-primary" />
              <span>Our Services</span>
            </h4>
            <ul className="space-y-3 text-gray-300">
              <li><a href="#" className="hover:text-primary transition-colors hover:translate-x-1 inline-block duration-300">Oil Change & Maintenance</a></li>
              <li><a href="#" className="hover:text-primary transition-colors hover:translate-x-1 inline-block duration-300">Brake Service & Repair</a></li>
              <li><a href="#" className="hover:text-primary transition-colors hover:translate-x-1 inline-block duration-300">Tire Service & Alignment</a></li>
              <li><a href="#" className="hover:text-primary transition-colors hover:translate-x-1 inline-block duration-300">Engine Diagnostics</a></li>
              <li><a href="#" className="hover:text-primary transition-colors hover:translate-x-1 inline-block duration-300">Transmission Service</a></li>
              <li><a href="#" className="hover:text-primary transition-colors hover:translate-x-1 inline-block duration-300">Battery & Electrical</a></li>
            </ul>
          </div>
          
          <div className="space-y-6">
            <h4 className="text-xl font-bold">Contact Information</h4>
            <div className="space-y-4 text-gray-300">
              <div className="flex items-start space-x-3 group">
                <MapPin className="h-5 w-5 text-primary mt-0.5 group-hover:scale-110 transition-transform" />
                <div>
                  <p className="font-medium">123 Main Street</p>
                  <p>Your City, ST 12345</p>
                </div>
              </div>
              <div className="flex items-center space-x-3 group">
                <Phone className="h-5 w-5 text-primary group-hover:scale-110 transition-transform" />
                <a href="tel:5551234567" className="hover:text-primary transition-colors font-medium">
                  (555) 123-4567
                </a>
              </div>
              <div className="flex items-center space-x-3 group">
                <Mail className="h-5 w-5 text-primary group-hover:scale-110 transition-transform" />
                <a href="mailto:info@autocarepro.com" className="hover:text-primary transition-colors font-medium">
                  info@autocarepro.com
                </a>
              </div>
            </div>
            
            <div className="space-y-3">
              <h5 className="font-semibold text-lg">Business Hours</h5>
              <div className="text-gray-300 text-sm space-y-1">
                <p>Monday - Friday: 7:00 AM - 6:00 PM</p>
                <p>Saturday: 8:00 AM - 4:00 PM</p>
                <p>Sunday: Closed</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-300 text-center md:text-left">
              <p>&copy; 2024 AutoCare Pro. All rights reserved.</p>
              <p className="text-sm mt-1">Professional automotive service you can trust.</p>
            </div>
            <div className="flex space-x-6 text-sm text-gray-300">
              <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-primary transition-colors">Warranty Info</a>
            </div>
          </div>
        </div>
        
        {/* Emergency contact CTA */}
        <div className="mt-12 p-6 bg-gradient-glass backdrop-blur-sm rounded-2xl border border-white/10 text-center">
          <h4 className="text-xl font-bold mb-2">Need Emergency Service?</h4>
          <p className="text-gray-300 mb-4">24/7 roadside assistance and emergency repairs available</p>
          <Button className="bg-gradient-accent hover:bg-gradient-secondary shadow-button-custom transition-all duration-300">
            Call Emergency Line
          </Button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;