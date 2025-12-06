import { Shield, ArrowRight } from 'lucide-react';
import miraImage from '@/assets/mira-bhandari.png';

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="top" className="min-h-screen bg-background pt-28 sm:pt-32 md:pt-36 pb-16 md:pb-24">
      <div className="container-luxury px-4 md:px-8 pt-8 sm:pt-12 md:pt-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <div className="space-y-6 md:space-y-8 animate-fade-in">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-2 border-2 border-primary rounded-sm">
              <Shield className="w-4 h-4 text-primary flex-shrink-0" />
              <span className="text-xs sm:text-sm font-medium text-primary tracking-wide uppercase whitespace-nowrap">
                Defending Your Future
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-semibold text-foreground leading-[1.1] tracking-tight">
              Elite Criminal Defence{' '}
              <span className="text-gold">in Toronto.</span>
            </h1>

            {/* Subhead */}
            <div className="space-y-3">
              <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed">
                Strong representation for high-stakes cases. When everything is on the line, you need an advocate who will fight relentlessly.
              </p>
              <p className="text-lg sm:text-xl md:text-2xl font-heading font-semibold text-primary">
                Serving all of Ontario.
              </p>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={() => scrollToSection('contact-form')}
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-medium rounded-sm hover:bg-primary/90 transition-all shadow-gold hover:shadow-lg"
              >
                Book Free Consultation
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
              <button
                onClick={() => scrollToSection('practice-areas')}
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-foreground text-foreground font-medium rounded-sm hover:bg-foreground hover:text-card transition-all"
              >
                Practice Areas
              </button>
            </div>
          </div>

          {/* Right Content - Image */}
          <div className="relative animate-fade-in-right" style={{ animationDelay: '200ms' }}>
            <div className="relative">
              {/* Gold Border Offset */}
              <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-primary rounded-sm" />
              
              {/* Image Container */}
              <div className="relative bg-card rounded-sm overflow-hidden shadow-card">
                <img
                  src={miraImage}
                  alt="Mira Bhandari, Lead Counsel at Mira Law"
                  className="w-full h-auto object-cover aspect-[4/5]"
                />
                
                {/* Overlay Text */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-foreground/90 via-foreground/60 to-transparent p-6">
                  <p className="text-card font-heading text-xl font-medium">
                    Mira Bhandari
                  </p>
                  <p className="text-card/80 text-sm tracking-wide uppercase">
                    Lead Counsel
                  </p>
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
