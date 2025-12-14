import { Phone } from 'lucide-react';

const MobileCallBar = () => {
  return (
    <a
      href="tel:+14379734680"
      className="fixed bottom-0 left-0 right-0 z-50 md:hidden flex items-center justify-center gap-3 py-4 bg-primary text-primary-foreground font-medium shadow-lg"
    >
      <Phone className="w-5 h-5" />
      <span>Call Now: 437-973-4680</span>
    </a>
  );
};

export default MobileCallBar;
