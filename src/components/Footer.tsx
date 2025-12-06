import { Scale, ArrowUp, Linkedin } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-navy text-card py-12 md:py-16">
      <div className="container-luxury px-4 md:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo & Copyright */}
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="flex items-center gap-3">
              <Scale className="w-6 h-6 text-primary" />
              <span className="font-heading text-xl font-semibold">
                Mira Law
              </span>
            </div>
            <p className="text-sm text-card/60">
              © {new Date().getFullYear()} Mira Law. All rights reserved.
            </p>
          </div>

          {/* Address */}
          <div className="text-center md:text-left">
            <p className="text-sm text-card/80">
              130 Queens Quay, Suite 922<br />
              Toronto, ON M5A 4J9
            </p>
          </div>

          {/* Social & Back to Top */}
          <div className="flex items-center gap-6">
            <a
              href="https://www.linkedin.com/in/mridulbhandari/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 flex items-center justify-center border border-card/20 rounded-sm hover:border-primary hover:text-primary transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            
            <button
              onClick={scrollToTop}
              className="w-10 h-10 flex items-center justify-center bg-primary text-primary-foreground rounded-sm hover:bg-primary/90 transition-colors"
              aria-label="Back to top"
            >
              <ArrowUp className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
