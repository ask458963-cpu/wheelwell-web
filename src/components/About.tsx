import { Card, CardContent } from "@/components/ui/card";
import { Users, Award, Clock, Shield } from "lucide-react";

const stats = [
  {
    icon: Users,
    number: "10,000+",
    label: "Happy Customers"
  },
  {
    icon: Award,
    number: "15+",
    label: "Years Experience"
  },
  {
    icon: Clock,
    number: "24/7",
    label: "Emergency Service"
  },
  {
    icon: Shield,
    number: "100%",
    label: "Satisfaction Guarantee"
  }
];

const About = () => {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6 text-automotive-dark">
              Why Choose AutoCare Pro?
            </h2>
            <p className="text-lg text-automotive-gray mb-8">
              With over 15 years of experience serving our community, we've built our reputation 
              on honest service, expert craftsmanship, and genuine care for our customers. 
              Our ASE-certified technicians use the latest diagnostic equipment and quality parts 
              to keep your vehicle running at its best.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-3"></div>
                <div>
                  <h4 className="font-semibold text-automotive-dark">ASE Certified Technicians</h4>
                  <p className="text-automotive-gray">Our team holds industry-recognized certifications and ongoing training.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-3"></div>
                <div>
                  <h4 className="font-semibold text-automotive-dark">Transparent Pricing</h4>
                  <p className="text-automotive-gray">No hidden fees or surprise charges. You'll know the cost upfront.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-3"></div>
                <div>
                  <h4 className="font-semibold text-automotive-dark">Warranty Coverage</h4>
                  <p className="text-automotive-gray">All our work is backed by comprehensive warranties for your peace of mind.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <Card key={index} className="bg-gradient-card border-0 shadow-card-custom text-center p-6">
                <CardContent className="p-0">
                  <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <stat.icon className="h-8 w-8 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-automotive-dark mb-2">
                    {stat.number}
                  </div>
                  <div className="text-automotive-gray font-medium">
                    {stat.label}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;