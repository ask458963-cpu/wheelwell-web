import { Card, CardContent } from "@/components/ui/card";
import { Users, Award, Clock, Shield, CheckCircle } from "lucide-react";

const stats = [
  {
    icon: Users,
    number: "10,000+",
    label: "Happy Customers",
    subtext: "Trust our expertise"
  },
  {
    icon: Award,
    number: "15+",
    label: "Years Experience",
    subtext: "Industry leadership"
  },
  {
    icon: Clock,
    number: "24/7",
    label: "Emergency Service",
    subtext: "Always available"
  },
  {
    icon: Shield,
    number: "100%",
    label: "Satisfaction Guarantee",
    subtext: "Your peace of mind"
  }
];

const features = [
  {
    title: "ASE Certified Technicians",
    description: "Our expert team holds industry-recognized certifications and receives ongoing training to stay current with automotive technology."
  },
  {
    title: "Transparent Pricing",
    description: "No hidden fees or surprise charges. You'll receive a detailed estimate upfront with clear explanations of all services."
  },
  {
    title: "Comprehensive Warranties",
    description: "All our work is backed by extensive warranties for your complete peace of mind and long-term satisfaction."
  },
  {
    title: "State-of-the-Art Equipment",
    description: "We invest in the latest diagnostic and repair equipment to provide accurate, efficient service for all vehicle makes and models."
  }
];

const About = () => {
  return (
    <section id="about" className="py-24 bg-gradient-to-br from-background via-automotive-light/30 to-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-8 fade-in-left">
            <div className="space-y-6">
              <div className="inline-flex items-center space-x-2 bg-gradient-glass backdrop-blur-sm rounded-full px-6 py-3 text-sm font-medium">
                <Award className="h-4 w-4 text-primary" />
                <span className="text-automotive-gray">Why Choose Us</span>
              </div>
              
              <h2 className="text-5xl font-bold leading-tight">
                <span className="text-gradient-primary">Excellence</span> in Every Service
              </h2>
              
              <p className="text-xl text-automotive-gray leading-relaxed">
                With over 15 years of dedicated service to our community, we've built our reputation 
                on honest work, expert craftsmanship, and genuine care for our customers. 
                Our ASE-certified technicians combine experience with cutting-edge technology 
                to deliver automotive excellence.
              </p>
            </div>
            
            <div className="space-y-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-4 group">
                  <div className="w-3 h-3 bg-gradient-button rounded-full mt-3 group-hover:scale-125 transition-transform duration-300"></div>
                  <div className="space-y-2">
                    <h4 className="font-bold text-automotive-dark text-lg group-hover:text-primary transition-colors">
                      {feature.title}
                    </h4>
                    <p className="text-automotive-gray leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="fade-in-right">
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <Card key={index} className="glass-effect hover-lift text-center p-8 group border-0" style={{ animationDelay: `${index * 0.1}s` }}>
                  <CardContent className="p-0 space-y-4">
                    <div className="w-20 h-20 bg-gradient-button rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300 shadow-button-custom">
                      <stat.icon className="h-10 w-10 text-white" />
                    </div>
                    <div>
                      <div className="text-4xl font-bold text-gradient-primary mb-2">
                        {stat.number}
                      </div>
                      <div className="text-automotive-dark font-bold text-lg mb-1">
                        {stat.label}
                      </div>
                      <div className="text-automotive-gray text-sm">
                        {stat.subtext}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            <div className="mt-8 p-8 glass-effect rounded-2xl">
              <div className="flex items-center space-x-3 mb-4">
                <CheckCircle className="h-6 w-6 text-automotive-accent" />
                <h4 className="font-bold text-automotive-dark text-lg">Quality Promise</h4>
              </div>
              <p className="text-automotive-gray leading-relaxed">
                Every service comes with our commitment to quality workmanship, 
                fair pricing, and customer satisfaction. Your trust drives our excellence.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;