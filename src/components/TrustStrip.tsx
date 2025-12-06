import { Clock, Award } from 'lucide-react';

const TrustStrip = () => {
  return (
    <section className="py-8 md:py-12 bg-muted border-y border-border">
      <div className="container-luxury px-4 md:px-8">
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 lg:gap-24">
          {/* LSO Badge */}
          <div className="flex items-center gap-3 opacity-70 hover:opacity-100 transition-opacity">
            <Award className="w-8 h-8 text-muted-foreground" />
            <div className="text-left">
              <p className="text-sm font-semibold text-foreground tracking-wide">LSO</p>
              <p className="text-xs text-muted-foreground">Law Society of Ontario</p>
            </div>
          </div>

          {/* Divider */}
          <div className="hidden md:block h-10 w-px bg-border" />

          {/* 24/7 Availability */}
          <div className="flex items-center gap-3 opacity-70 hover:opacity-100 transition-opacity">
            <Clock className="w-8 h-8 text-muted-foreground" />
            <div className="text-left">
              <p className="text-sm font-semibold text-foreground tracking-wide">24/7</p>
              <p className="text-xs text-muted-foreground">Emergency Availability</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustStrip;
