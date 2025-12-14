import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MapPin } from 'lucide-react';
import miraLogo from '@/assets/mira-logo.png';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string, isRoute: boolean) => {
    setIsMobileMenuOpen(false);
    
    if (isRoute) {
      navigate(id);
    } else {
      // If we're not on the homepage, navigate there first
      if (location.pathname !== '/') {
        navigate('/', { state: { scrollTo: id } });
      } else {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
  };

  const scrollToSection = (id: string) => {
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: id } });
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    { label: 'Practice Areas', id: 'practice-areas', isRoute: false },
    { label: 'About Our Firm', id: 'about-firm', isRoute: false },
    { label: 'Our Approach', id: 'faq-section', isRoute: false },
    { label: 'Blog', id: '/blog', isRoute: true },
  ];

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'shadow-elegant' : ''}`}>
        {/* Top Bar */}
        <div className="bg-[hsl(30_5%_42%)] border-b border-[hsl(30_5%_36%)]">
          <div className="container-luxury flex items-center justify-between py-2 px-3 sm:px-4 md:px-8">
            <div className="hidden lg:flex items-center gap-2 text-sm text-[hsl(0_0%_75%)]">
              <MapPin className="w-4 h-4 text-primary" />
              <span>130 Queens Quay, Suite 922, Toronto, ON</span>
            </div>
            <div className="flex items-center gap-2 sm:gap-4 md:gap-6 ml-auto">
              <a 
                href="tel:+14379734680" 
                className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm font-medium text-[hsl(0_0%_95%)] hover:text-primary transition-colors"
              >
                <Phone className="w-3 h-3 sm:w-4 sm:h-4 text-primary" />
                <span>437-973-4680</span>
              </a>
              <button
                onClick={() => scrollToSection('contact-form')}
                className="text-xs sm:text-sm lg:text-lg font-bold px-3 sm:px-5 lg:px-8 py-2 sm:py-3 bg-primary text-primary-foreground rounded-sm hover:bg-primary/90 transition-colors whitespace-nowrap"
              >
                <span className="hidden sm:inline">Book a Free Consultation</span>
                <span className="sm:hidden">Book Now</span>
              </button>
            </div>
          </div>
        </div>

        {/* Main Navigation */}
        <div className="bg-[hsl(30_5%_42%)] border-b border-[hsl(30_5%_36%)]">
          <div className="container-luxury flex items-center justify-between px-3 sm:px-4 md:px-8 h-20 sm:h-28 md:h-36 lg:h-40">
            {/* Logo */}
            <button 
              onClick={() => scrollToSection('top')}
              className="flex items-center group"
            >
              <img 
                src={miraLogo} 
                alt="Mira Law" 
                className="h-28 sm:h-40 md:h-56 lg:h-72 w-auto transition-transform group-hover:scale-105"
              />
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-4 lg:gap-8 xl:gap-10">
              {navLinks.map((link) => {
                const href = link.isRoute ? link.id : `/#${link.id}`;
                return (
                  <a
                    key={link.id}
                    href={href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.id, link.isRoute);
                    }}
                    className="text-sm lg:text-base xl:text-xl font-bold text-[hsl(0_0%_90%)] hover:text-primary transition-colors relative group"
                  >
                    {link.label}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
                  </a>
                );
              })}
            </nav>

            {/* CTA Button Desktop */}
            <button
              onClick={() => scrollToSection('contact-form')}
              className="hidden lg:block px-6 lg:px-10 py-3 lg:py-4 bg-[hsl(0_0%_95%)] text-[hsl(30_5%_42%)] font-bold text-base lg:text-xl rounded-sm hover:bg-[hsl(0_0%_85%)] transition-colors"
            >
              Get Help Now
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-[hsl(0_0%_95%)]"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 z-40 bg-card transition-all duration-300 md:hidden ${
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8 pt-32">
          {navLinks.map((link, index) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id, link.isRoute)}
              className="text-2xl font-heading font-medium text-foreground hover:text-primary transition-colors"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => scrollToSection('contact-form')}
            className="mt-8 px-8 py-4 bg-primary text-primary-foreground font-medium text-lg rounded-sm"
          >
            Book a Free Consultation
          </button>
        </div>
      </div>
    </>
  );
};

export default Header;
