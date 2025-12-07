import { Clock, Award } from 'lucide-react';

const TrustStrip = () => {
  return (
    <section className="py-6 sm:py-8 md:py-12 bg-muted border-y border-border">
      <div className="container-luxury px-4 sm:px-6 md:px-8">
        <div className="flex flex-row items-center justify-center gap-6 sm:gap-10 md:gap-16 lg:gap-24">
          {/* LSO Badge */}
          <div className="flex items-center gap-2 sm:gap-3 opacity-70 hover:opacity-100 transition-opacity">
            <Award className="w-6 h-6 sm:w-8 sm:h-8 text-muted-foreground" />
            <div className="text-left">
              <p className="text-xs sm:text-sm font-semibold text-foreground tracking-wide">LSO</p>
              <p className="text-[10px] sm:text-xs text-muted-foreground">Law Society of Ontario</p>
            </div>
          </div>

          {/* Divider */}
          <div className="h-8 sm:h-10 w-px bg-border" />

          {/* 24/7 Availability */}
          <div className="flex items-center gap-2 sm:gap-3 opacity-70 hover:opacity-100 transition-opacity">
            <Clock className="w-6 h-6 sm:w-8 sm:h-8 text-muted-foreground" />
            <div className="text-left">
              <p className="text-xs sm:text-sm font-semibold text-foreground tracking-wide">24/7</p>
              <p className="text-[10px] sm:text-xs text-muted-foreground">Emergency Availability</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustStrip;
