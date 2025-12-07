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
      <div className="container-luxury px-4 sm:px-6 md:px-8">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-10 sm:mb-12 md:mb-16">
          <p className="text-xs sm:text-sm font-medium text-primary tracking-widest uppercase mb-3 sm:mb-4">
            About Our Firm
          </p>
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground mb-6 sm:mb-8 animate-fade-in">
            Protect Your Legacy.{' '}
            <span className="text-gold">Defend Your Rights.</span>
          </h2>
          
          <div className="space-y-4 sm:space-y-6 text-base sm:text-lg text-muted-foreground leading-relaxed animate-fade-in" style={{ animationDelay: '200ms' }}>
            <p>
              Criminal allegations threaten more than just your liberty—they jeopardize your career, your family, and your standing in the community.
            </p>
            <p>
              However, <span className="text-foreground font-medium">an arrest is not a conviction</span>. We stand between you and the power of the state. Expert advocacy to secure your future.
            </p>
          </div>
        </div>

        {/* Meet Mira */}
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-16 mb-12 sm:mb-16 md:mb-20">
          <div className="space-y-4 sm:space-y-6">
            <h3 className="font-heading text-xl sm:text-2xl md:text-3xl font-semibold text-foreground">
              Meet Mira Bhandari
            </h3>
            <div className="space-y-3 sm:space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
              <p>
                From a young age, Mira Bhandari knew she wanted to be a criminal defence lawyer. The idea of standing up for individuals against the immense power of the state—ensuring that everyone receives a fair trial—has always been her calling.
              </p>
              <p>
                Mira articled at one of Toronto's top criminal defence firms in the heart of downtown, where she was mentored by some of the most respected names in the field. After completing her articles, she continued as an associate, handling a wide range of criminal matters from bail hearings to complex trials.
              </p>
              <p>
                This experience gave her invaluable courtroom skills and a deep understanding of how to build winning defence strategies. Now, with Mira Law, she brings that same level of dedication and expertise to every client she represents.
              </p>
            </div>
          </div>
          
          <div className="space-y-4 sm:space-y-6">
            <h3 className="font-heading text-xl sm:text-2xl md:text-3xl font-semibold text-foreground">
              Why Choose Mira Law?
            </h3>
            <ul className="space-y-3 sm:space-y-4">
              <li className="flex items-start gap-2 sm:gap-3">
                <div className="w-2 h-2 rounded-full bg-primary mt-1.5 sm:mt-2 flex-shrink-0" />
                <p className="text-sm sm:text-base text-muted-foreground">
                  <span className="text-foreground font-medium">Direct Access</span> — You will always have direct communication with your lawyer, not a middleman.
                </p>
              </li>
              <li className="flex items-start gap-2 sm:gap-3">
                <div className="w-2 h-2 rounded-full bg-primary mt-1.5 sm:mt-2 flex-shrink-0" />
                <p className="text-sm sm:text-base text-muted-foreground">
                  <span className="text-foreground font-medium">Strategic Defence</span> — Every case receives a tailored strategy designed for the best possible outcome.
                </p>
              </li>
              <li className="flex items-start gap-2 sm:gap-3">
                <div className="w-2 h-2 rounded-full bg-primary mt-1.5 sm:mt-2 flex-shrink-0" />
                <p className="text-sm sm:text-base text-muted-foreground">
                  <span className="text-foreground font-medium">Transparent Process</span> — We keep you informed at every stage and explain your options clearly.
                </p>
              </li>
              <li className="flex items-start gap-2 sm:gap-3">
                <div className="w-2 h-2 rounded-full bg-primary mt-1.5 sm:mt-2 flex-shrink-0" />
                <p className="text-sm sm:text-base text-muted-foreground">
                  <span className="text-foreground font-medium">Passionate Advocacy</span> — Criminal defence isn't just my profession—it's my lifelong passion.
                </p>
              </li>
            </ul>
          </div>
        </div>

        {/* Firm Philosophy */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 md:mb-20">
          <h3 className="font-heading text-xl sm:text-2xl md:text-3xl font-semibold text-foreground mb-4 sm:mb-6">
            A Boutique Practice, A Personal Approach
          </h3>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Mira Law is a boutique criminal defence firm founded on the principle that every accused person deserves exceptional representation. Our focused practice allows us to provide the attention and dedication that larger firms simply cannot match. We understand that behind every case is a person whose life hangs in the balance.
          </p>
        </div>

        {/* Values */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
          {values.map((value, index) => (
            <div 
              key={value.title}
              className="text-center p-4 sm:p-6 rounded-sm bg-background hover:shadow-card transition-all duration-300"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-10 h-10 sm:w-14 sm:h-14 mx-auto mb-3 sm:mb-4 flex items-center justify-center bg-primary/10 rounded-sm">
                <value.icon className="w-5 h-5 sm:w-7 sm:h-7 text-primary" />
              </div>
              <h4 className="font-heading text-sm sm:text-lg font-semibold text-foreground mb-1 sm:mb-2">
                {value.title}
              </h4>
              <p className="text-xs sm:text-sm text-muted-foreground">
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
