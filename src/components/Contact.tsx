import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, MapPin, Clock, Mail } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-automotive-light">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-automotive-dark">
            Get In Touch
          </h2>
          <p className="text-xl text-automotive-gray max-w-2xl mx-auto">
            Ready to schedule your service? Contact us today for expert automotive care.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-6">
            <Card className="bg-gradient-card border-0 shadow-card-custom">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center">
                    <Phone className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-automotive-dark mb-1">Phone</h4>
                    <p className="text-automotive-gray">(555) 123-4567</p>
                    <p className="text-sm text-automotive-gray">Call for immediate assistance</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-card border-0 shadow-card-custom">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center">
                    <MapPin className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-automotive-dark mb-1">Address</h4>
                    <p className="text-automotive-gray">123 Main Street</p>
                    <p className="text-automotive-gray">Your City, ST 12345</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-card border-0 shadow-card-custom">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center">
                    <Clock className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-automotive-dark mb-1">Hours</h4>
                    <p className="text-automotive-gray">Mon-Fri: 7:00 AM - 6:00 PM</p>
                    <p className="text-automotive-gray">Sat: 8:00 AM - 4:00 PM</p>
                    <p className="text-automotive-gray">Sun: Closed</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
          
          <div className="lg:col-span-2">
            <Card className="bg-gradient-card border-0 shadow-card-custom">
              <CardHeader>
                <CardTitle className="text-2xl text-automotive-dark">Schedule Your Service</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-automotive-dark mb-2 block">
                      First Name
                    </label>
                    <Input placeholder="Your first name" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-automotive-dark mb-2 block">
                      Last Name
                    </label>
                    <Input placeholder="Your last name" />
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-automotive-dark mb-2 block">
                      Email
                    </label>
                    <Input type="email" placeholder="your.email@example.com" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-automotive-dark mb-2 block">
                      Phone
                    </label>
                    <Input type="tel" placeholder="(555) 123-4567" />
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-automotive-dark mb-2 block">
                      Vehicle Make
                    </label>
                    <Input placeholder="e.g., Toyota" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-automotive-dark mb-2 block">
                      Vehicle Model
                    </label>
                    <Input placeholder="e.g., Camry" />
                  </div>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-automotive-dark mb-2 block">
                    Service Needed
                  </label>
                  <Textarea 
                    placeholder="Please describe the service you need or any issues you're experiencing with your vehicle..."
                    className="min-h-[100px]"
                  />
                </div>
                
                <Button className="w-full bg-gradient-primary shadow-button-custom text-lg py-6">
                  Schedule Service
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;