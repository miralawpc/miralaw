import { Scale, Shield, Users, Award } from 'lucide-react';

const IntroSection = () => {
  const values = [
    {
      icon: Scale,
      title: 'Integrity',
      description: 'We uphold the highest ethical standards in every case we take on.'
    },
    {
      icon: Shield,
      title: 'Tenacity',
      description: 'We fight relentlessly to protect your rights and secure the best outcome.'
    },
    {
      icon: Users,
      title: 'Client-Focused',
      description: 'Your needs and concerns are at the centre of everything we do.'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'We bring exceptional skill and preparation to every matter.'
    }
  ];

  return (
    <section id="about-firm" className="section-padding bg-card">
      <div className="container-luxury px-4 md:px-8">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <p className="text-sm font-medium text-primary tracking-widest uppercase mb-4">
            About Our Firm
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground mb-8 animate-fade-in">
            Protect Your Legacy.{' '}
            <span className="text-gold">Defend Your Rights.</span>
          </h2>
          
          <div className="space-y-6 text-lg text-muted-foreground leading-relaxed animate-fade-in" style={{ animationDelay: '200ms' }}>
            <p>
              Criminal allegations threaten more than just your liberty—they jeopardize your career, your family, and your standing in the community.
            </p>
            <p>
              However, <span className="text-foreground font-medium">an arrest is not a conviction</span>. We stand between you and the power of the state. Expert advocacy to secure your future.
            </p>
          </div>
        </div>

        {/* Firm Story */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 mb-20">
          <div className="space-y-6">
            <h3 className="font-heading text-2xl sm:text-3xl font-semibold text-foreground">
              A Boutique Practice Built on Results
            </h3>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Mira Law is a boutique criminal defence firm founded on the principle that every accused person deserves exceptional representation, regardless of the charges they face.
              </p>
              <p>
                Led by Mira Bhandari, our firm combines rigorous legal expertise with a deeply personal approach. We understand that behind every case is a person whose life hangs in the balance.
              </p>
              <p>
                Our focused practice allows us to provide the attention and dedication that larger firms simply cannot match. When you retain Mira Law, you work directly with experienced counsel—not junior associates or paralegals.
              </p>
            </div>
          </div>
          
          <div className="space-y-6">
            <h3 className="font-heading text-2xl sm:text-3xl font-semibold text-foreground">
              Why Choose Mira Law?
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                <p className="text-muted-foreground">
                  <span className="text-foreground font-medium">Direct Access</span> — You will always have direct communication with your lawyer, not a middleman.
                </p>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                <p className="text-muted-foreground">
                  <span className="text-foreground font-medium">Strategic Defence</span> — Every case receives a tailored strategy designed for the best possible outcome.
                </p>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                <p className="text-muted-foreground">
                  <span className="text-foreground font-medium">Transparent Process</span> — We keep you informed at every stage and explain your options clearly.
                </p>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                <p className="text-muted-foreground">
                  <span className="text-foreground font-medium">Proven Results</span> — Our track record speaks for itself in acquittals, withdrawals, and reduced charges.
                </p>
              </li>
            </ul>
          </div>
        </div>

        {/* Values */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <div 
              key={value.title}
              className="text-center p-6 rounded-sm bg-background hover:shadow-card transition-all duration-300"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 mx-auto mb-4 flex items-center justify-center bg-primary/10 rounded-sm">
                <value.icon className="w-7 h-7 text-primary" />
              </div>
              <h4 className="font-heading text-lg font-semibold text-foreground mb-2">
                {value.title}
              </h4>
              <p className="text-sm text-muted-foreground">
                {value.description}
              </p>
            </div>
          ))}
        </div>

        {/* Decorative Element */}
        <div className="flex items-center justify-center gap-4 mt-16">
          <div className="h-px w-16 bg-primary/50" />
          <div className="w-3 h-3 rotate-45 border-2 border-primary" />
          <div className="h-px w-16 bg-primary/50" />
        </div>
      </div>
    </section>
  );
};

export default IntroSection;
