const IntroSection = () => {
  return (
    <section id="about-firm" className="section-padding bg-card">
      <div className="container-luxury text-center max-w-4xl">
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

        {/* Decorative Element */}
        <div className="flex items-center justify-center gap-4 mt-12">
          <div className="h-px w-16 bg-primary/50" />
          <div className="w-3 h-3 rotate-45 border-2 border-primary" />
          <div className="h-px w-16 bg-primary/50" />
        </div>
      </div>
    </section>
  );
};

export default IntroSection;
