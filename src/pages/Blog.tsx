import { Link } from 'react-router-dom';
import { Calendar, ArrowRight } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SEOHead from '@/components/SEOHead';

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  readTime: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'what-to-do-if-arrested',
    title: 'What To Do If You Are Arrested in Ontario',
    excerpt: 'Your constitutional rights under the Canadian Charter, including Section 10(a) and 10(b) protections, and critical steps to take in the first hours after arrest.',
    date: '2024-12-01',
    category: 'Your Rights',
    readTime: '12 min read'
  },
  {
    slug: 'understanding-bail-process',
    title: 'Understanding the Bail Process in Canada',
    excerpt: 'A comprehensive guide to Section 11(e) Charter protections, the three grounds for detention, reverse onus situations, and how to build a strong bail plan.',
    date: '2024-11-15',
    category: 'Legal Process',
    readTime: '14 min read'
  },
  {
    slug: 'impaired-driving-charges',
    title: 'Impaired Driving Charges: What You Need to Know',
    excerpt: 'Detailed analysis of Criminal Code Sections 320.14-320.19, mandatory minimum sentences, Bill C-46 changes, and defence strategies for DUI charges.',
    date: '2024-11-01',
    category: 'DUI Defence',
    readTime: '15 min read'
  },
  {
    slug: 'criminal-record-employment',
    title: 'How a Criminal Record Affects Employment',
    excerpt: 'Types of background checks, vulnerable sector screenings, Ontario Human Rights Code protections, record suspensions, and strategies for protecting your career.',
    date: '2024-10-20',
    category: 'After Conviction',
    readTime: '13 min read'
  }
];

// Generate JSON-LD for blog listing
const blogListingSchema = {
  "@context": "https://schema.org",
  "@type": "Blog",
  "name": "Mira Law Legal Insights",
  "description": "Expert articles on criminal law, your rights, and the legal process in Ontario from Mira Law.",
  "url": "https://miralaw.ca/blog",
  "publisher": {
    "@type": "LegalService",
    "name": "Mira Law",
    "url": "https://miralaw.ca"
  },
  "blogPost": blogPosts.map(post => ({
    "@type": "BlogPosting",
    "headline": post.title,
    "description": post.excerpt,
    "datePublished": post.date,
    "url": `https://miralaw.ca/blog/${post.slug}`,
    "author": {
      "@type": "Person",
      "name": "Mira Bhandari"
    }
  }))
};

const Blog = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="Criminal Law Blog | Legal Insights & Your Rights"
        description="Stay informed with expert articles on criminal law, your Charter rights, bail hearings, DUI defence, and the legal process in Ontario. Written by Toronto criminal defence lawyer Mira Bhandari."
        canonical="https://miralaw.ca/blog"
      />
      
      {/* JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogListingSchema) }}
      />
      
      <Header />
      
      <main className="pt-40 md:pt-48">
        {/* Hero */}
        <section className="section-padding bg-card">
          <div className="container-luxury px-4 md:px-8">
            <div className="max-w-3xl">
              <p className="text-sm font-medium text-primary tracking-widest uppercase mb-4">
                Legal Insights
              </p>
              <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-semibold text-foreground mb-6">
                Criminal Law Blog
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Stay informed with expert articles on criminal law, your rights, and the legal process in Ontario.
              </p>
            </div>
          </div>
        </section>

        {/* Blog Posts Grid */}
        <section className="section-padding bg-background">
          <div className="container-luxury px-4 md:px-8">
            <div className="grid md:grid-cols-2 gap-8">
              {blogPosts.map((post) => (
                <article 
                  key={post.slug}
                  className="bg-card rounded-sm p-6 md:p-8 hover:shadow-card transition-all duration-300 group"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-xs font-medium text-primary uppercase tracking-wider">
                      {post.category}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {post.readTime}
                    </span>
                  </div>
                  
                  <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                    <Link to={`/blog/${post.slug}`}>
                      {post.title}
                    </Link>
                  </h2>
                  
                  <p className="text-muted-foreground mb-6 line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      <time dateTime={post.date}>
                        {new Date(post.date).toLocaleDateString('en-CA', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </time>
                    </div>
                    
                    <Link 
                      to={`/blog/${post.slug}`}
                      className="flex items-center gap-1 text-sm font-medium text-primary hover:gap-2 transition-all"
                      aria-label={`Read more about ${post.title}`}
                    >
                      Read More
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Blog;