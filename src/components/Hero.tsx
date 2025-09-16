import { Button } from "@/components/ui/button";
import { CheckCircle, Wrench, Clock, Star, ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-[80vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-hero" />
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      {/* Floating elements */}
      <div className="absolute top-20 right-20 w-20 h-20 bg-gradient-accent rounded-full opacity-20 animate-float"></div>
      <div className="absolute bottom-32 left-20 w-16 h-16 bg-gradient-secondary rounded-full opacity-30 animate-float" style={{ animationDelay: '1s' }}></div>
      
      <div className="relative container mx-auto px-4 py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-white space-y-8">
            <div className="space-y-6 fade-in-left">
              <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-sm font-medium">
                <Star className="h-4 w-4 text-automotive-accent" />
                <span>Trusted by 10,000+ customers</span>
              </div>
              
              <h1 className="text-6xl md:text-7xl font-bold leading-tight">
                Expert Auto Care
                <span className="block text-gradient-accent bg-gradient-accent bg-clip-text text-transparent"> 
                  You Can Trust
                </span>
              </h1>
              
              <p className="text-xl leading-relaxed opacity-90 max-w-lg">
                Premium automotive service with certified technicians, cutting-edge equipment, 
                and a commitment to excellence that keeps you on the road with confidence.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 fade-in-left" style={{ animationDelay: '0.2s' }}>
              <Button size="lg" className="bg-gradient-accent hover:bg-gradient-secondary shadow-button-custom hover:shadow-hover transition-all duration-300 font-semibold px-8 py-6 text-lg group">
                Schedule Service Now
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg" className="border-2 border-white/30 text-white hover:bg-white/10 backdrop-blur-sm font-semibold px-8 py-6 text-lg transition-all duration-300">
                Get Free Quote
              </Button>
            </div>
            
            <div className="flex flex-wrap gap-8 text-sm fade-in-left" style={{ animationDelay: '0.4s' }}>
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-6 w-6 text-automotive-accent" />
                <span className="font-medium">ASE Certified Technicians</span>
              </div>
              <div className="flex items-center space-x-3">
                <Wrench className="h-6 w-6 text-automotive-accent" />
                <span className="font-medium">Latest Diagnostic Equipment</span>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="h-6 w-6 text-automotive-accent" />
                <span className="font-medium">Same-Day Service Available</span>
              </div>
            </div>
          </div>
          
          <div className="hidden lg:block fade-in-right">
            <div className="relative">
              <div className="w-96 h-96 bg-gradient-glass rounded-3xl p-8 shadow-glass hover-lift">
                <div className="text-automotive-dark space-y-6">
                  <h3 className="text-2xl font-bold">Quick Service Quote</h3>
                  <div className="space-y-4">
                    <div className="p-4 bg-white/50 rounded-xl">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">Oil Change</span>
                        <span className="text-automotive-blue font-bold">$39</span>
                      </div>
                    </div>
                    <div className="p-4 bg-white/50 rounded-xl">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">Brake Inspection</span>
                        <span className="text-automotive-blue font-bold">Free</span>
                      </div>
                    </div>
                    <div className="p-4 bg-white/50 rounded-xl">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">Engine Diagnostic</span>
                        <span className="text-automotive-blue font-bold">$99</span>
                      </div>
                    </div>
                  </div>
                  <Button className="w-full bg-gradient-button shadow-button-custom font-semibold">
                    Book Now
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;