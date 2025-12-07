import { useParams, Link, Navigate } from 'react-router-dom';
import { Calendar, ArrowLeft, Clock } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { blogPosts } from './Blog';

const blogContent: Record<string, string> = {
  'what-to-do-if-arrested': `
## Your Rights Upon Arrest

When you are arrested in Ontario, you have fundamental rights protected by the Canadian Charter of Rights and Freedoms. Understanding these rights is crucial to protecting yourself.

### The Right to Remain Silent

You have the right to remain silent. Beyond providing your name and address, you are not obligated to answer any questions from the police. Anything you say can and will be used against you in court.

### The Right to Counsel

You have the right to speak with a lawyer without delay. The police must inform you of this right and provide you with a reasonable opportunity to contact counsel. If you cannot afford a lawyer, you have the right to free legal advice through Legal Aid Ontario's toll-free number.

### What You Should Do

1. **Stay calm and be polite** - Do not resist arrest or argue with officers
2. **Clearly state that you wish to speak to a lawyer** - Exercise this right immediately
3. **Do not consent to searches** - Politely decline and let your lawyer handle this
4. **Remember details** - Note the officers' names, badge numbers, and what was said
5. **Contact a criminal defence lawyer as soon as possible**

### Common Mistakes to Avoid

Many people make the mistake of trying to explain their way out of the situation. This almost always makes things worse. The police are trained interrogators, and even innocent statements can be twisted or taken out of context.

Do not sign anything without first speaking to a lawyer. Do not agree to any tests or procedures without understanding your rights.
  `,
  'understanding-bail-process': `
## The Bail Process in Canada

After an arrest, one of the most pressing concerns is securing release from custody. The bail process determines whether you will be released while awaiting trial and under what conditions.

### Types of Release

There are several ways you may be released:

1. **Release by Police** - For less serious offences, police may release you with a Promise to Appear or an Undertaking
2. **Bail Hearing** - For more serious charges, you will appear before a Justice of the Peace or Judge

### The Bail Hearing

At a bail hearing, the Crown must show why your detention is justified on one of three grounds:

- **Primary Ground**: To ensure you attend court
- **Secondary Ground**: To protect public safety
- **Tertiary Ground**: To maintain confidence in the justice system

### What Makes a Strong Bail Plan

A successful bail plan typically includes:

- A suitable surety (someone who will supervise you)
- A stable residence
- Employment or schooling plans
- Addressing any concerns the Crown may have

### The Role of a Surety

A surety is someone who agrees to supervise you and ensure you follow your bail conditions. They pledge a sum of money that they could lose if you breach your conditions or fail to appear in court.

### How We Can Help

Having an experienced criminal defence lawyer at your bail hearing significantly improves your chances of release. We prepare comprehensive bail plans and advocate effectively on your behalf.
  `,
  'impaired-driving-charges': `
## Impaired Driving in Canada

Impaired driving remains one of the most commonly prosecuted criminal offences in Canada. The consequences of a conviction are severe and far-reaching.

### Types of Impaired Driving Charges

- **Impaired Operation** - Operating a vehicle while impaired by alcohol or drugs
- **Over 80** - Operating with a blood alcohol concentration over 80mg/100ml
- **Refusal** - Refusing to provide a breath sample
- **Impaired Causing Bodily Harm or Death** - The most serious charges

### Penalties

For a first offence, mandatory minimum penalties include:

- A fine of at least $1,000
- A driving prohibition of at least one year
- A criminal record

Subsequent offences carry mandatory jail time and longer driving prohibitions.

### Possible Defences

Every case is unique, but common defences include:

- **Charter violations** - Were your rights violated during the stop or arrest?
- **Procedural errors** - Did police follow proper procedures?
- **Reliability of testing** - Were the breath tests administered correctly?
- **Identity** - Can the Crown prove you were the driver?

### Beyond the Criminal Case

A conviction affects more than just your criminal record. You may face:

- Increased insurance rates
- Travel restrictions (especially to the United States)
- Employment consequences
- Ignition interlock requirements

### Get Legal Help Early

If you've been charged with impaired driving, contact a lawyer immediately. Time-sensitive evidence may need to be preserved, and early intervention can make a significant difference in your case.
  `,
  'criminal-record-employment': `
## Criminal Records and Employment

A criminal record can create significant barriers to employment. Understanding how employers view criminal records and what options you have is essential.

### What Employers Can See

In Canada, employers cannot access your criminal record without your consent. However, many employers require criminal background checks as a condition of employment, particularly in:

- Healthcare
- Education
- Financial services
- Government positions
- Any role working with vulnerable populations

### Vulnerable Sector Checks

Some positions require a Vulnerable Sector Check, which is more comprehensive and includes information about pardoned sexual offences.

### Your Rights as an Applicant

Under the Ontario Human Rights Code, employers cannot discriminate based on a pardoned conviction. However, they can consider non-pardoned convictions if they are relevant to the job.

### Options for Moving Forward

**Record Suspension (Pardon)**: After a waiting period, you may apply for a record suspension, which seals your record from most background checks.

- Summary offences: 5-year wait
- Indictable offences: 10-year wait

**File Destruction**: In some cases, you may be able to have your fingerprints and photographs destroyed if charges were withdrawn or you were acquitted.

### Planning for the Future

If you're facing criminal charges, one of the considerations is the long-term impact on your employment. An experienced criminal defence lawyer will work to achieve outcomes that minimize these consequences wherever possible.
  `
};

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  
  const post = blogPosts.find(p => p.slug === slug);
  const content = slug ? blogContent[slug] : null;
  
  if (!post || !content) {
    return <Navigate to="/blog" replace />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-40 md:pt-48">
        {/* Article Header */}
        <section className="section-padding bg-card">
          <div className="container-luxury px-4 md:px-8">
            <div className="max-w-3xl mx-auto">
              <Link 
                to="/blog"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Blog
              </Link>
              
              <div className="flex items-center gap-4 mb-4">
                <span className="text-xs font-medium text-primary uppercase tracking-wider">
                  {post.category}
                </span>
              </div>
              
              <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground mb-6">
                {post.title}
              </h1>
              
              <div className="flex items-center gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <time dateTime={post.date}>
                    {new Date(post.date).toLocaleDateString('en-CA', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </time>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>{post.readTime}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Article Content */}
        <section className="section-padding bg-background">
          <div className="container-luxury px-4 md:px-8">
            <article className="max-w-3xl mx-auto prose prose-lg prose-neutral dark:prose-invert">
              <div 
                className="text-muted-foreground leading-relaxed space-y-6"
                dangerouslySetInnerHTML={{ 
                  __html: content
                    .replace(/## (.*)/g, '<h2 class="font-heading text-2xl font-semibold text-foreground mt-10 mb-4">$1</h2>')
                    .replace(/### (.*)/g, '<h3 class="font-heading text-xl font-semibold text-foreground mt-8 mb-3">$1</h3>')
                    .replace(/\*\*(.*?)\*\*/g, '<strong class="text-foreground font-medium">$1</strong>')
                    .replace(/- (.*)/g, '<li class="ml-4">$1</li>')
                    .replace(/(\d+)\. (.*)/g, '<li class="ml-4"><span class="text-primary font-medium">$1.</span> $2</li>')
                    .split('\n\n')
                    .map(p => p.startsWith('<') ? p : `<p>${p}</p>`)
                    .join('')
                }}
              />
            </article>
            
            {/* CTA */}
            <div className="max-w-3xl mx-auto mt-16 p-8 bg-card rounded-sm border-2 border-primary text-center">
              <h3 className="font-heading text-2xl font-semibold text-foreground mb-4">
                Need Legal Assistance?
              </h3>
              <p className="text-muted-foreground mb-6">
                If you're facing criminal charges, contact Mira Law for a free consultation.
              </p>
              <Link
                to="/#contact-form"
                className="inline-block px-8 py-3 bg-primary text-white font-medium rounded-sm hover:bg-primary/90 transition-colors"
              >
                Book Free Consultation
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default BlogPost;