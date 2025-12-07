import { 
  Car, 
  Heart, 
  Shield, 
  Pill, 
  Gavel, 
  Wallet, 
  Users, 
  Scale 
} from 'lucide-react';

const practiceAreas = [
  { title: 'DUI & Impaired Driving', icon: Car, description: 'Protect your licence and freedom' },
  { title: 'Domestic Assault', icon: Heart, description: 'Sensitive, strategic defence' },
  { title: 'Sexual Assault', icon: Shield, description: 'Vigorous protection of your rights' },
  { title: 'Drug Offences', icon: Pill, description: 'Trafficking, possession, production' },
  { title: 'Bail Hearings', icon: Gavel, description: 'Urgent release applications' },
  { title: 'Fraud & Theft', icon: Wallet, description: 'Financial crime defence' },
  { title: 'Youth Offences', icon: Users, description: 'Specialized youth advocacy' },
  { title: 'All Criminal Charges', icon: Scale, description: 'Comprehensive representation' },
];

const PracticeAreas = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact-form');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="practice-areas" className="section-padding bg-background">
      <div className="container-luxury px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-10 md:mb-16">
          <p className="text-xs sm:text-sm font-medium text-primary tracking-widest uppercase mb-3 sm:mb-4">
            Areas of Practice
          </p>
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground">
            Criminal Defence Services
          </h2>
        </div>

        {/* Practice Areas Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
          {practiceAreas.map((area, index) => (
            <button
              key={area.title}
              onClick={scrollToContact}
              className="group p-4 sm:p-6 md:p-8 bg-card rounded-sm shadow-elegant hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 text-left border-2 border-transparent hover:border-primary"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <area.icon className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 text-primary mb-2 sm:mb-3 md:mb-4 transition-transform group-hover:scale-110" />
              <h3 className="font-heading text-sm sm:text-base md:text-lg font-semibold text-foreground mb-1 sm:mb-2">
                {area.title}
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground hidden sm:block">
                {area.description}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PracticeAreas;
