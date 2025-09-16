import { Button } from "@/components/ui/button";
import { CheckCircle, Wrench, Clock } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-[600px] flex items-center bg-gradient-hero">
      <div className="absolute inset-0 bg-black/40" />
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      <div className="relative container mx-auto px-4 py-20">
        <div className="max-w-2xl text-white">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Expert Auto Care
            <span className="block text-accent"> You Can Trust</span>
          </h1>
          
          <p className="text-xl mb-8 opacity-90">
            Professional automotive service with certified technicians, 
            modern equipment, and a commitment to excellence that keeps you on the road.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-white shadow-button-custom">
              Schedule Service
            </Button>
            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-automotive-dark">
              Get Quote
            </Button>
          </div>
          
          <div className="flex flex-wrap gap-6 text-sm">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-accent" />
              <span>Certified Technicians</span>
            </div>
            <div className="flex items-center space-x-2">
              <Wrench className="h-5 w-5 text-accent" />
              <span>Modern Equipment</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock className="h-5 w-5 text-accent" />
              <span>Quick Turnaround</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;