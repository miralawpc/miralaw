import { Shield, ArrowRight, Clock } from 'lucide-react';
import miraImage from '@/assets/mira-bhandari.png';
const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth'
      });
    }
  };
  return <section id="top" className="min-h-screen bg-background pt-32 sm:pt-36 md:pt-40 pb-16 md:pb-24">
      <div className="container-luxury px-4 sm:px-6 md:px-8 pt-6 sm:pt-10 md:pt-16">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-20 items-center">
          {/* Left Content */}
          <div className="space-y-5 sm:space-y-6 md:space-y-8 animate-fade-in order-2 lg:order-1">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 border-2 border-primary rounded-sm">
              <Shield className="w-4 h-4 text-primary flex-shrink-0" />
              <span className="text-xs sm:text-sm font-medium text-primary tracking-wide uppercase whitespace-nowrap">
                Defending Your Future
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-semibold text-foreground leading-[1.15] tracking-tight">
              Elite Criminal Defence{' '}
              <span className="text-gold">in Toronto.</span>
            </h1>

            {/* Subhead */}
            <div className="space-y-2 sm:space-y-3">
              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground max-w-xl leading-relaxed">
                Strong representation for high-stakes cases. When everything is on the line, you need an advocate who will fight relentlessly.
              </p>
              <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-heading font-semibold text-primary">
                Serving all of Ontario.
              </p>
              <p className="inline-flex items-center gap-2 text-sm sm:text-base md:text-lg font-bold text-foreground">
                <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                24 Hour Availability
              </p>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2 sm:pt-4">
              <button onClick={() => scrollToSection('contact-form')} className="group inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-primary text-primary-foreground text-sm sm:text-base font-medium rounded-sm hover:bg-primary/90 transition-all shadow-gold hover:shadow-lg">
                Book a Free Consultation
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
              <button onClick={() => scrollToSection('practice-areas')} className="inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 border-2 border-foreground text-foreground text-sm sm:text-base font-medium rounded-sm hover:bg-foreground hover:text-card transition-all">
                Practice Areas
              </button>
            </div>
          </div>

          {/* Right Content - Image */}
          <div className="relative animate-fade-in-right order-1 lg:order-2" style={{
          animationDelay: '200ms'
        }}>
            <div className="relative max-w-sm mx-auto lg:max-w-none">
              {/* Gold Border Offset */}
              <div className="absolute -bottom-3 -right-3 sm:-bottom-4 sm:-right-4 w-full h-full border-2 border-primary rounded-sm" />
              
              {/* Image Container */}
              <div className="relative bg-card rounded-sm overflow-hidden shadow-card">
                <img alt="Mira Bhandari, Lead Counsel at Mira Law" className="w-full h-auto object-cover aspect-[4/5]" src="/lovable-uploads/aa84bd8f-0f27-4e5b-8a2a-300fb385a2da.jpg" />
                
                {/* Overlay Text */}
                <div className="absolute bottom-0 left-0 right-0 bg-card p-4 sm:p-6">
                  <p className="text-foreground font-heading text-lg sm:text-xl font-medium">
                    Mira Bhandari
                  </p>
                  <p className="text-muted-foreground text-xs sm:text-sm tracking-wide uppercase">
                    Lead Counsel
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default Hero;