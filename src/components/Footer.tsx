import { ArrowUp, Linkedin } from 'lucide-react';
import miraLogo from '@/assets/mira-logo.png';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[hsl(30_5%_42%)] text-white py-10 sm:py-12 md:py-16 mb-16 md:mb-0">
      <div className="container-luxury px-4 sm:px-6 md:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8">
          {/* Logo & Copyright */}
          <div className="flex flex-col items-center md:items-start gap-3 sm:gap-4">
            <img 
              src={miraLogo} 
              alt="Mira Law" 
              className="h-8 sm:h-10 w-auto brightness-0 invert"
            />
            <p className="text-xs sm:text-sm text-white/60 text-center md:text-left">
              © {new Date().getFullYear()} Mira Law. All rights reserved.
            </p>
          </div>

          {/* Address */}
          <div className="text-center md:text-left">
            <p className="text-xs sm:text-sm text-white/80">
              130 Queens Quay, Suite 922<br />
              Toronto, ON M5A 4J9
            </p>
          </div>

          {/* Social & Back to Top */}
          <div className="flex items-center gap-4 sm:gap-6">
            <a
              href="https://www.linkedin.com/in/mridulbhandari/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center border border-white/20 rounded-sm hover:border-primary hover:text-primary transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4 sm:w-5 sm:h-5" />
            </a>
            
            <button
              onClick={scrollToTop}
              className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center bg-primary text-primary-foreground rounded-sm hover:bg-primary/90 transition-colors"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
