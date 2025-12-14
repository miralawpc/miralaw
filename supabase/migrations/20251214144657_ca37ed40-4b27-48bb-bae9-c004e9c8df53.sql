-- Create sitemap_routes table for storing dynamic routes
CREATE TABLE public.sitemap_routes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  path TEXT NOT NULL UNIQUE,
  lastmod DATE NOT NULL DEFAULT CURRENT_DATE,
  changefreq TEXT NOT NULL DEFAULT 'monthly' CHECK (changefreq IN ('always', 'hourly', 'daily', 'weekly', 'monthly', 'yearly', 'never')),
  priority NUMERIC(2,1) NOT NULL DEFAULT 0.8 CHECK (priority >= 0.0 AND priority <= 1.0),
  is_blog_post BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.sitemap_routes ENABLE ROW LEVEL SECURITY;

-- Public read access for sitemap generation (anyone can read sitemap data)
CREATE POLICY "Anyone can read sitemap routes"
ON public.sitemap_routes
FOR SELECT
USING (true);

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_sitemap_routes_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  NEW.lastmod = CURRENT_DATE;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_sitemap_routes_updated_at
BEFORE UPDATE ON public.sitemap_routes
FOR EACH ROW
EXECUTE FUNCTION public.update_sitemap_routes_updated_at();

-- Seed with initial blog post routes
INSERT INTO public.sitemap_routes (path, lastmod, changefreq, priority, is_blog_post) VALUES
('/blog', '2024-12-14', 'weekly', 0.9, false),
('/blog/what-to-do-if-arrested', '2024-12-01', 'monthly', 0.8, true),
('/blog/understanding-bail-process', '2024-11-15', 'monthly', 0.8, true),
('/blog/impaired-driving-charges', '2024-11-01', 'monthly', 0.8, true),
('/blog/criminal-record-employment', '2024-10-20', 'monthly', 0.8, true);