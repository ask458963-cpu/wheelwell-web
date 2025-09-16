import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Wrench, 
  Gauge, 
  CircleDot, 
  Car, 
  Battery, 
  Zap 
} from "lucide-react";

const services = [
  {
    icon: Wrench,
    title: "Oil Change & Maintenance",
    description: "Regular oil changes and preventive maintenance to keep your engine running smoothly.",
    price: "Starting at $39"
  },
  {
    icon: CircleDot,
    title: "Brake Service",
    description: "Complete brake inspections, pad replacements, and rotor resurfacing for safe stopping.",
    price: "Starting at $89"
  },
  {
    icon: Car,
    title: "Tire Service",
    description: "Tire installation, rotation, balancing, and alignment for optimal performance.",
    price: "Starting at $59"
  },
  {
    icon: Gauge,
    title: "Engine Diagnostics",
    description: "Advanced computer diagnostics to identify and resolve engine issues quickly.",
    price: "Starting at $99"
  },
  {
    icon: Zap,
    title: "Transmission Service",
    description: "Transmission fluid changes, repairs, and complete rebuilds by expert technicians.",
    price: "Starting at $149"
  },
  {
    icon: Battery,
    title: "Battery & Electrical",
    description: "Battery testing, replacement, and electrical system diagnostics and repairs.",
    price: "Starting at $79"
  }
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-automotive-light">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 text-automotive-dark">
            Our Services
          </h2>
          <p className="text-xl text-automotive-gray max-w-2xl mx-auto">
            Comprehensive automotive services delivered by certified professionals 
            using state-of-the-art equipment and quality parts.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="bg-gradient-card border-0 shadow-card-custom hover:shadow-automotive transition-all duration-300 group">
              <CardHeader className="text-center pb-4">
                <div className="mx-auto w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-xl text-automotive-dark">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-automotive-gray mb-4">
                  {service.description}
                </p>
                <div className="text-2xl font-bold text-primary mb-4">
                  {service.price}
                </div>
                <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-white">
                  Learn More
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;