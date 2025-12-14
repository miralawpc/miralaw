import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SEOHead
        title="Page Not Found | 404"
        description="The page you're looking for doesn't exist. Return to Mira Law's homepage for criminal defence services in Toronto and Ontario."
        noindex={true}
      />
      
      <Header />
      
      <main className="flex-1 flex items-center justify-center pt-32 pb-16">
        <div className="text-center px-4">
          <p className="text-primary font-medium tracking-widest uppercase mb-4">404 Error</p>
          <h1 className="font-heading text-5xl md:text-6xl font-semibold text-foreground mb-6">
            Page Not Found
          </h1>
          <p className="text-lg text-muted-foreground mb-8 max-w-md mx-auto">
            The page you're looking for doesn't exist or has been moved.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/" 
              className="inline-block px-8 py-3 bg-primary text-white font-medium rounded-sm hover:bg-primary/90 transition-colors"
            >
              Return Home
            </Link>
            <Link 
              to="/blog" 
              className="inline-block px-8 py-3 border border-primary text-primary font-medium rounded-sm hover:bg-primary/10 transition-colors"
            >
              View Blog
            </Link>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default NotFound;
