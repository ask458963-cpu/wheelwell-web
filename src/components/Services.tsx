import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Wrench, 
  Gauge, 
  CircleDot, 
  Car, 
  Battery, 
  Zap,
  ArrowRight 
} from "lucide-react";

const services = [
  {
    icon: Wrench,
    title: "Oil Change & Maintenance",
    description: "Premium oil changes and comprehensive preventive maintenance to optimize engine performance and longevity.",
    price: "Starting at $39",
    features: ["Synthetic oil available", "Multi-point inspection", "Filter replacement"]
  },
  {
    icon: CircleDot,
    title: "Brake Service",
    description: "Complete brake system service including inspections, pad replacements, and rotor resurfacing for maximum safety.",
    price: "Starting at $89",
    features: ["Free brake inspection", "Lifetime warranty options", "Same-day service"]
  },
  {
    icon: Car,
    title: "Tire Service",
    description: "Professional tire installation, rotation, balancing, and precision alignment for optimal performance and safety.",
    price: "Starting at $59",
    features: ["Road hazard warranty", "Tire pressure monitoring", "Alignment check"]
  },
  {
    icon: Gauge,
    title: "Engine Diagnostics",
    description: "Advanced computer diagnostics using state-of-the-art equipment to quickly identify and resolve engine issues.",
    price: "Starting at $99",
    features: ["Full system scan", "Detailed report", "Expert recommendations"]
  },
  {
    icon: Zap,
    title: "Transmission Service",
    description: "Complete transmission care including fluid changes, repairs, and rebuilds by certified transmission specialists.",
    price: "Starting at $149",
    features: ["Transmission flush", "Expert diagnostics", "Warranty coverage"]
  },
  {
    icon: Battery,
    title: "Battery & Electrical",
    description: "Comprehensive battery testing, replacement, and electrical system diagnostics to keep your vehicle powered.",
    price: "Starting at $79",
    features: ["Free battery test", "Electrical system check", "Quality batteries"]
  }
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-gradient-to-br from-automotive-light via-background to-automotive-light/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-20 fade-in-up">
          <div className="inline-flex items-center space-x-2 bg-gradient-glass backdrop-blur-sm rounded-full px-6 py-3 text-sm font-medium mb-6">
            <Wrench className="h-4 w-4 text-primary" />
            <span className="text-automotive-gray">Professional Services</span>
          </div>
          <h2 className="text-5xl font-bold mb-6 text-gradient-primary">
            Our Premium Services
          </h2>
          <p className="text-xl text-automotive-gray max-w-3xl mx-auto leading-relaxed">
            Experience automotive excellence with our comprehensive service offerings, 
            delivered by certified professionals using cutting-edge equipment and premium parts.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="glass-effect hover-lift group border-0 relative overflow-hidden fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="absolute inset-0 bg-gradient-button opacity-0 group-hover:opacity-5 transition-opacity duration-300"></div>
              
              <CardHeader className="text-center pb-4 relative">
                <div className="mx-auto w-20 h-20 bg-gradient-button rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-all duration-300 shadow-button-custom">
                  <service.icon className="h-10 w-10 text-white" />
                </div>
                <CardTitle className="text-2xl text-automotive-dark font-bold group-hover:text-primary transition-colors">
                  {service.title}
                </CardTitle>
              </CardHeader>
              
              <CardContent className="text-center space-y-6">
                <p className="text-automotive-gray leading-relaxed">
                  {service.description}
                </p>
                
                <div className="space-y-3">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center justify-center space-x-2 text-sm text-automotive-gray">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
                
                <div className="text-3xl font-bold text-gradient-primary mb-6">
                  {service.price}
                </div>
                
                <Button className="w-full bg-gradient-button hover:bg-gradient-secondary shadow-button-custom hover:shadow-hover transition-all duration-300 group/btn font-semibold">
                  Learn More
                  <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-16 fade-in-up" style={{ animationDelay: '0.8s' }}>
          <Button size="lg" className="bg-gradient-accent hover:bg-gradient-secondary shadow-button-custom hover:shadow-hover transition-all duration-300 font-semibold px-8 py-6 text-lg">
            View All Services
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;