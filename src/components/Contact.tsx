import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, MapPin, Clock, Mail, Send } from "lucide-react";

const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    primary: "(555) 123-4567",
    secondary: "Call for immediate assistance",
    action: "tel:5551234567"
  },
  {
    icon: Mail,
    title: "Email",
    primary: "info@autocarepro.com",
    secondary: "Get a quick response",
    action: "mailto:info@autocarepro.com"
  },
  {
    icon: MapPin,
    title: "Location",
    primary: "123 Main Street",
    secondary: "Your City, ST 12345",
    action: "https://maps.google.com"
  },
  {
    icon: Clock,
    title: "Business Hours",
    primary: "Mon-Fri: 7:00 AM - 6:00 PM",
    secondary: "Sat: 8:00 AM - 4:00 PM, Sun: Closed",
    action: null
  }
];

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-gradient-to-br from-automotive-light via-background to-automotive-light/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-20 fade-in-up">
          <div className="inline-flex items-center space-x-2 bg-gradient-glass backdrop-blur-sm rounded-full px-6 py-3 text-sm font-medium mb-6">
            <Phone className="h-4 w-4 text-primary" />
            <span className="text-automotive-gray">Get In Touch</span>
          </div>
          <h2 className="text-5xl font-bold mb-6 text-gradient-primary">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-automotive-gray max-w-3xl mx-auto leading-relaxed">
            Schedule your service appointment today and experience the AutoCare Pro difference. 
            Our team is ready to provide exceptional automotive care for your vehicle.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2 space-y-6">
            {contactInfo.map((info, index) => (
              <Card key={index} className="glass-effect hover-lift border-0 fade-in-left" style={{ animationDelay: `${index * 0.1}s` }}>
                <CardContent className="p-8">
                  <div className="flex items-start space-x-6">
                    <div className="w-16 h-16 bg-gradient-button rounded-2xl flex items-center justify-center shadow-button-custom">
                      <info.icon className="h-8 w-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-automotive-dark text-lg mb-2">{info.title}</h4>
                      {info.action ? (
                        <a href={info.action} className="text-primary font-semibold hover:text-automotive-blue-light transition-colors text-lg">
                          {info.primary}
                        </a>
                      ) : (
                        <p className="text-automotive-dark font-semibold text-lg">{info.primary}</p>
                      )}
                      <p className="text-automotive-gray text-sm mt-1">{info.secondary}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
            
            <div className="p-8 glass-effect rounded-2xl fade-in-left" style={{ animationDelay: '0.5s' }}>
              <h4 className="font-bold text-automotive-dark text-lg mb-4">Why Choose AutoCare Pro?</h4>
              <ul className="space-y-3 text-automotive-gray">
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span>Same-day service available</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span>Free diagnostic consultations</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span>Lifetime warranty options</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span>Transparent, upfront pricing</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="lg:col-span-3 fade-in-right">
            <Card className="glass-effect border-0 shadow-glass">
              <CardHeader className="p-8 pb-4">
                <CardTitle className="text-3xl text-automotive-dark font-bold">Schedule Your Service</CardTitle>
                <p className="text-automotive-gray text-lg">Get expert automotive care with just a few clicks</p>
              </CardHeader>
              <CardContent className="p-8 pt-4 space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-automotive-dark">
                      First Name *
                    </label>
                    <Input placeholder="Your first name" className="h-12 bg-white/50 border-white/20 focus:border-primary" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-automotive-dark">
                      Last Name *
                    </label>
                    <Input placeholder="Your last name" className="h-12 bg-white/50 border-white/20 focus:border-primary" />
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-automotive-dark">
                      Email Address *
                    </label>
                    <Input type="email" placeholder="your.email@example.com" className="h-12 bg-white/50 border-white/20 focus:border-primary" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-automotive-dark">
                      Phone Number *
                    </label>
                    <Input type="tel" placeholder="(555) 123-4567" className="h-12 bg-white/50 border-white/20 focus:border-primary" />
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-automotive-dark">
                      Vehicle Make
                    </label>
                    <Input placeholder="e.g., Toyota, Ford, BMW" className="h-12 bg-white/50 border-white/20 focus:border-primary" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-automotive-dark">
                      Vehicle Model & Year
                    </label>
                    <Input placeholder="e.g., Camry 2020" className="h-12 bg-white/50 border-white/20 focus:border-primary" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-automotive-dark">
                    Service Needed
                  </label>
                  <Textarea 
                    placeholder="Please describe the service you need or any issues you're experiencing with your vehicle. The more details you provide, the better we can assist you."
                    className="min-h-[120px] bg-white/50 border-white/20 focus:border-primary"
                  />
                </div>
                
                <Button className="w-full bg-gradient-button hover:bg-gradient-secondary shadow-button-custom hover:shadow-hover transition-all duration-300 text-lg py-6 font-semibold group">
                  Schedule Service Now
                  <Send className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                
                <p className="text-sm text-automotive-gray text-center">
                  * Required fields. We'll contact you within 2 hours during business hours.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;