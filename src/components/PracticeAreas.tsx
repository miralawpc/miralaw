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
      <div className="container-luxury px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <p className="text-sm font-medium text-primary tracking-widest uppercase mb-4">
            Areas of Practice
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground">
            Criminal Defence Services
          </h2>
        </div>

        {/* Practice Areas Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {practiceAreas.map((area, index) => (
            <button
              key={area.title}
              onClick={scrollToContact}
              className="group p-6 md:p-8 bg-card rounded-sm shadow-elegant hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 text-left border-2 border-transparent hover:border-primary"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <area.icon className="w-10 h-10 text-primary mb-4 transition-transform group-hover:scale-110" />
              <h3 className="font-heading text-lg font-semibold text-foreground mb-2">
                {area.title}
              </h3>
              <p className="text-sm text-muted-foreground">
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
