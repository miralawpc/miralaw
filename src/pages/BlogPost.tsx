import { useParams, Link, Navigate } from 'react-router-dom';
import { Calendar, ArrowLeft, Clock } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SEOHead from '@/components/SEOHead';
import { blogPosts } from './Blog';

const blogContent: Record<string, string> = {
  'what-to-do-if-arrested': `
Your Rights Upon Arrest Under the Canadian Charter

When police place you under arrest in Ontario, you are immediately protected by Sections 7 through 14 of the Canadian Charter of Rights and Freedoms. These constitutional protections exist because the state wields enormous power, and our legal system recognizes that individuals need safeguards against potential abuses of that power.

The Right to Know Why You Are Being Arrested

The moment you are detained or arrested, police must promptly inform you of the reasons for your arrest under Section 10(a). This is not a mere formality—it is a constitutional requirement established in cases like R. v. Evans (1991). The information must be clear enough that you understand the substance of the allegations against you. If police fail to do this, any evidence obtained afterward may be excluded at trial under Section 24(2) of the Charter.

The Right to Counsel

This is arguably your most important right upon arrest under Section 10(b). You have the right to retain and instruct counsel without delay, and to be informed of that right. The Supreme Court of Canada in R. v. Brydges (1990) established that police must also inform you of the availability of Legal Aid and duty counsel services.

Once you invoke your right to counsel, police must provide you with a reasonable opportunity to contact a lawyer (including access to a telephone in private), cease questioning you until you have had the chance to speak with counsel, and not attempt to elicit incriminating statements through either direct questioning or more subtle techniques. The only exception is for roadside breath demands in impaired driving cases, where the Supreme Court has held that the right to counsel is suspended for this limited purpose.

The Right to Remain Silent

While not explicitly stated in Section 10, the right to silence is a fundamental principle of Canadian criminal law, derived from Section 7 of the Charter (the right to life, liberty, and security of the person). The Supreme Court confirmed in R. v. Hebert (1990) that the state cannot use its superior power to override an individual's decision to remain silent.

What does this mean practically? You must identify yourself to police (name and address). Beyond that, you are not obligated to answer any questions. Your silence cannot be used against you at trial. Police cannot use tricks or undercover officers to circumvent your decision to remain silent.

What You Should Do: A Step-by-Step Guide

Immediately upon arrest, stay calm and comply physically with the arrest—resisting arrest is a separate criminal offence under Section 129 of the Criminal Code, and it will only make your situation worse. Clearly and unambiguously state: "I want to speak to a lawyer." Use these exact words. Do not say "maybe I should talk to a lawyer" or "do you think I need a lawyer?" After invoking your right to counsel, remain silent and politely decline to answer questions by saying "I will not be answering any questions until I speak with my lawyer."

At the police station, contact a criminal defence lawyer immediately. If you do not have a lawyer, call duty counsel (the number will be provided to you) as a temporary measure, but retain private counsel as soon as possible. Do not consent to searches—if police ask for permission to search your home, vehicle, or electronic devices, politely decline by saying "I do not consent to any searches." Do not provide statements, written or recorded, even if police suggest it will help you.

Document everything you can remember: note the names and badge numbers of officers involved, remember the timeline of events (when were you stopped, when were you read your rights, when did you first request a lawyer), and recall what was said by both you and the officers.

Common Mistakes That Damage Cases

Trying to explain yourself is a common mistake. Many people believe that if they just explain what happened, police will understand and let them go. This virtually never happens. Police are trained interrogators who use sophisticated psychological techniques. Even truthful statements can be taken out of context, misremembered, or used to build a case against you.

Believing police promises is another mistake. Police are legally permitted to lie to you during investigations. Promises that "things will go easier if you cooperate" are not binding and often not true. The only person whose advice you should trust is your own lawyer.

Consenting to searches can be damaging. If police had the legal authority to search, they would not be asking for your permission. When you consent, you waive important constitutional protections and make it much harder to challenge any evidence found.

Talking to cellmates or friends is also problematic. Conversations with cellmates are not privileged and can be used against you. Similarly, phone calls from jail (except to your lawyer) are recorded. Do not discuss your case with anyone except your lawyer.

The Importance of Early Legal Intervention

The decisions you make in the first hours after arrest can determine the outcome of your entire case. Evidence can be preserved or lost, Charter arguments can be strengthened or waived, and the foundation for your defence is established in these critical early moments. Contact a criminal defence lawyer immediately—most offer 24/7 emergency lines for exactly this reason.
  `,
  'understanding-bail-process': `
The Constitutional Right to Bail in Canada

Section 11(e) of the Canadian Charter of Rights and Freedoms guarantees that any person charged with an offence has the right "not to be denied reasonable bail without just cause." This constitutional protection reflects a fundamental principle: in Canada, you are presumed innocent until proven guilty, and pre-trial detention should be the exception, not the rule.

The Legal Framework

The bail provisions are found in Part XVI of the Criminal Code, specifically Sections 493 to 529. These sections were significantly amended by Bill C-75 in 2019, which reinforced the "ladder principle"—the idea that release should be on the least restrictive terms necessary.

Types of Release: The Ladder Principle

The law requires police and courts to consider release options in a specific order, starting with the least restrictive.

Release by Police (Section 498-499)

For many offences, police have the authority to release you directly from the station. This can take several forms: an Appearance Notice (a simple document requiring you to appear in court on a specified date), an Undertaking to Police (release with conditions such as no contact with complainants, curfews, or abstaining from alcohol), or Release on Recognizance (a promise to pay a specified amount if you fail to appear, with no money deposited upfront).

Release by a Justice (Bail Hearing)

If police do not release you, you must be brought before a Justice of the Peace or Judge within 24 hours (or as soon as practicable) for a bail hearing, known formally as a "show cause" hearing.

The Three Grounds for Detention

At a bail hearing, the Crown can argue for your detention on three grounds, established in Section 515(10) of the Criminal Code.

Primary Ground: Ensuring Attendance in Court

Under Section 515(10)(a), the Crown argues you are a flight risk. Factors considered include your ties to the community (family, employment, property ownership), your criminal record (particularly any history of failing to appear), your residency status in Canada, and the strength of the Crown's case.

Secondary Ground: Protection of Public Safety

Under Section 515(10)(b), the Crown argues you pose a danger to the public or specific individuals. This is often the most contested ground, particularly in cases involving allegations of violence. Factors include the nature and circumstances of the alleged offence, your criminal history (especially for similar offences), any history of domestic violence, and whether the alleged offence was committed while on bail for another matter.

Tertiary Ground: Maintaining Confidence in the Justice System

Under Section 515(10)(c), this is the most controversial ground, used only in exceptional circumstances. The Crown must show that detention is necessary to maintain public confidence in the administration of justice, considering the apparent strength of the prosecution's case, the gravity of the offence, the circumstances surrounding its commission, and the potential for a lengthy prison sentence. The Supreme Court in R. v. St-Cloud (2015) emphasized this ground should be used sparingly.

Reverse Onus Situations

In certain serious cases, the burden shifts to you to show why you should be released. These "reverse onus" situations include murder charges, certain firearms offences, criminal organization offences, terrorism offences, offences allegedly committed while already on bail for another indictable offence, and allegations of intimate partner violence where you have a prior conviction for violence against an intimate partner.

Building a Strong Bail Plan

A successful bail plan addresses the Crown's concerns directly.

A Suitable Surety

A surety is someone who agrees to supervise you and ensure compliance with your bail conditions. The ideal surety has no criminal record (or a very dated one), knows you well enough to exercise meaningful supervision, has sufficient financial resources to pledge, understands the seriousness of their obligation, and can articulate a plan for supervision.

A Stable Residence

The court wants to know you have a fixed address where you can be located. Living with your surety is often preferred.

Employment or Education

Demonstrating that you have productive activities and reasons to remain in the community strengthens your application.

Addressing Specific Concerns

If the allegation involves alcohol, proposing abstention and treatment shows the court you are taking the matter seriously. If it involves an alleged victim, robust no-contact provisions are essential.

The Bail Hearing Process

You have the right to a bail hearing within 24 hours of arrest, though it is sometimes strategically advisable to adjourn to prepare a stronger application. Bail hearings operate on relaxed evidentiary rules. The Crown typically reads in a summary of allegations (the "synopsis") and your criminal record. Defence counsel can call witnesses (including proposed sureties) and present documentary evidence. The Justice will either release you (with or without conditions), detain you, or in some cases, order a detention review at a later date.

If Bail Is Denied

A denial of bail is not the end. You can seek a bail review before a Superior Court Judge under Section 520/521, bring a new bail application if circumstances have changed (such as a new surety or changed living arrangements), or apply for release pending appeal if you are ultimately convicted.

Why Legal Representation Matters

Studies consistently show that accused persons represented by counsel at bail hearings are significantly more likely to be released, and on less restrictive conditions. An experienced criminal defence lawyer knows how to prepare sureties for cross-examination, anticipate and address Crown concerns, present your case in the most favourable light, and navigate the procedural requirements efficiently.
  `,
  'impaired-driving-charges': `
Impaired driving offences carry some of the most severe consequences in Canadian criminal law, including lengthy driving prohibitions and far-reaching collateral consequences. The legal landscape has also changed dramatically with Bill C-46 (2018), which introduced new offences and expanded police powers.

The Current Legal Framework

Impaired driving offences are found in Sections 320.14 to 320.19 of the Criminal Code. The main offences are:

Impaired Operation (Section 320.14(1)(a))

Operating a conveyance (vehicle, vessel, aircraft, or railway equipment) while your ability to operate is impaired to any degree by alcohol, drugs, or a combination. "Impaired to any degree" is a low threshold—the Crown does not need to prove you were "drunk," only that your ability to operate was affected.

Operation Over 80 mg (Section 320.14(1)(b))

Operating a conveyance with a blood alcohol concentration (BAC) equal to or exceeding 80 mg of alcohol per 100 ml of blood within two hours of ceasing to operate. Note the critical change: under the old law, your BAC had to be over 80 at the time of driving. Now, it is an offence to be over 80 within two hours of driving, regardless of when you consumed alcohol.

Drug-Impaired Driving (Section 320.14(1)(c) and (d))

Operating with blood drug concentrations exceeding prescribed limits. For THC (cannabis), the limits are 2 to 5 nanograms per ml of blood for a summary conviction offence, 5 nanograms or more for a hybrid offence with higher penalties, and a combined limit of 50 mg alcohol plus 2.5 nanograms THC.

Refusal or Failure to Comply (Section 320.15)

Failing or refusing to comply with a demand for breath samples, blood samples, or physical coordination tests. This offence carries the same penalties as impaired driving—there is no advantage to refusing.

Impaired Operation Causing Bodily Harm or Death

These are among the most serious offences in the Criminal Code under Sections 320.14(2) and (3). Impaired driving causing death can result in life imprisonment.

Approved Screening Devices and Evidentiary Breath Tests

Police can demand a breath sample using an Approved Screening Device (ASD) at the roadside if they have reasonable suspicion you have alcohol in your body. Under Bill C-46, police can now demand an ASD sample from any driver they lawfully stop, even without suspicion—though this "mandatory alcohol screening" provision is being challenged in courts.

If you fail or register a "warn" on the ASD, police will demand you accompany them to provide evidentiary breath samples on an Approved Instrument at the station. Two samples are taken, at least 15 minutes apart, and the lower reading is used as evidence.

Drug Recognition Evaluations

For suspected drug impairment, police may demand Standardized Field Sobriety Tests (SFST) at the roadside, evaluation by a Drug Recognition Expert (DRE) at the station, and blood or urine samples for laboratory analysis. DRE evaluations are complex 12-step assessments that trained officers use to identify drug categories causing impairment. Their reliability is frequently challenged in court.

Defences to Impaired Driving Charges

Every case is unique, but common defence strategies include:

Charter Violations

Was there a lawful basis for the initial stop? Was the ASD demand made with reasonable suspicion (for pre-C-46 cases)? Were you informed of your right to counsel? Were you given a reasonable opportunity to contact a lawyer? Were delays in the breath testing process unreasonable? If Charter rights are violated, evidence may be excluded under Section 24(2), potentially resulting in acquittal.

Challenging the Breath Test Results

Was the Approved Instrument properly maintained and calibrated? Was the operator qualified and did they follow proper procedures? Can you raise a reasonable doubt about the accuracy of the readings? Did you consume alcohol after driving but before testing (the "bolus drinking" defence)?

Challenging Impairment Evidence

Are the observations of impairment consistent with the alleged BAC? Could physical symptoms be explained by other factors (fatigue, medical conditions, nervousness)? Was the driving actually erratic, or is there another explanation?

Identity and Care or Control

Can the Crown prove you were the driver? If charged with "care or control" while parked, can you establish you had no intention to drive?

Collateral Consequences Beyond the Criminal Case

An impaired driving conviction affects far more than your criminal record.

Driving Prohibitions and Ignition Interlock

Federal driving prohibitions run from 1 year to life. Provincial administrative penalties often add further suspensions. To regain your license, most provinces require participation in an ignition interlock program (a device that requires a breath sample before the vehicle will start) for at least one year.

Insurance Consequences

Your insurance rates will increase dramatically—often 3 to 5 times higher—for years after a conviction. Some insurers will refuse to cover you entirely, requiring you to obtain high-risk insurance.

Travel Restrictions

The United States treats impaired driving as a serious offence. A conviction can render you inadmissible to the US, requiring a formal waiver application to enter. This process is expensive, time-consuming, and not guaranteed.

Employment Consequences

A criminal record can affect employment, particularly in fields requiring driving or security clearances. Professional licensing bodies (for lawyers, doctors, nurses, teachers, etc.) must be notified of criminal convictions.

Why Early Legal Intervention Is Critical

Impaired driving cases are document-intensive. Your lawyer needs to obtain disclosure promptly, including the Certificate of Analysis, Approved Instrument maintenance and calibration records, officer training records, video footage (if available), and communications logs. Some evidence (like dispatch recordings) may be destroyed after a limited time. Engaging counsel immediately ensures that all relevant evidence is preserved for your defence.
  `,
  'criminal-record-employment': `
How a Criminal Record Affects Your Career

A criminal record can create significant barriers to employment, professional licensing, and career advancement. Understanding exactly how criminal records work in Canada—and what options exist for managing their impact—is essential for anyone facing charges or living with a past conviction.

What Exactly Is a Criminal Record?

In Canada, a criminal record is created when you are convicted of an offence under the Criminal Code or certain other federal statutes. It is maintained by the Royal Canadian Mounted Police (RCMP) in the Canadian Police Information Centre (CPIC) database. Importantly, arrests, charges, and even acquittals can also appear in police databases, though they are not technically part of your "criminal record." This distinction matters for background checks.

Types of Background Checks

Employers use different levels of background checks depending on the position.

Criminal Record Check (Basic)

This search checks the CPIC database for convictions. It will reveal convictions for which no record suspension (pardon) has been granted, outstanding charges and warrants, and certain court orders (peace bonds, probation). It will NOT typically reveal pardoned convictions, absolute or conditional discharges (after the applicable waiting period), withdrawn or dismissed charges, or acquittals.

Criminal Record and Judicial Matters Check

This more detailed check includes everything in a basic check plus outstanding charges, judicial orders (probation, prohibition orders), and certain non-conviction dispositions.

Vulnerable Sector Check

Required for positions involving children or vulnerable adults, this is the most comprehensive check. It includes everything in the judicial matters check, a flag for any record suspension for sexual offences (requiring further investigation), and local police records, which may include contact with police even without charges.

Sectors Most Affected by Criminal Records

Certain industries have heightened scrutiny for criminal records.

Healthcare professionals (nurses, physicians, pharmacists, etc.) are required to disclose criminal records to their regulatory colleges. A record does not automatically bar you from practicing, but it triggers a review process. Offences involving dishonesty, violence, or sexual misconduct are viewed most seriously.

Teachers and school employees typically require vulnerable sector checks. Convictions for violence, sexual offences, or drug trafficking are often disqualifying. Regulatory bodies may also impose conditions or suspensions.

Banks, investment firms, and insurance companies conduct thorough background checks. Offences involving fraud, theft, or dishonesty are particularly problematic. IIROC and other regulators must be notified of criminal convictions.

Lawyers must disclose criminal convictions to their law society. Police services require extensive background checks and typically will not hire anyone with a criminal record.

Commercial drivers, pilots, and those working at airports or ports require clean records for security clearances. Impaired driving convictions are especially relevant for driving-related positions.

Federal government positions often require security clearances. Even old or minor convictions can affect clearance eligibility.

Your Rights as a Job Applicant

The Ontario Human Rights Code provides important protections.

It is discriminatory for an employer to refuse to hire you based on a pardoned conviction. If you have received a record suspension, you are not required to disclose that conviction.

Even for non-pardoned convictions, employers can only consider records that are reasonably related to the job. A 20-year-old theft conviction may not be relevant to a current accounting position, particularly if you can demonstrate rehabilitation.

In some circumstances, employers have a duty to accommodate employees with criminal records, particularly if the record is related to a disability (such as addiction).

Discharges: Absolute and Conditional

Not all criminal convictions result in a permanent record. For less serious offences, courts can grant discharges.

A conditional discharge means you are found guilty but not convicted. You must complete a period of probation. After completing the conditions and waiting one year (for summary offences) or three years (for indictable offences), the discharge is removed from CPIC.

An absolute discharge is similar, but with no probation conditions. The discharge is removed from CPIC after one year. Discharges appear on vulnerable sector checks during the waiting period but should not appear afterward.

Record Suspensions (Pardons)

A record suspension (formerly called a pardon) seals your criminal record from most background checks. It does not erase the record—it still exists—but it is kept separate from regular CPIC searches.

Eligibility waiting periods from completion of sentence are 5 years for summary conviction offences and 10 years for indictable offences. The waiting period begins when you have completed all elements of your sentence, including fines, probation, and any driving prohibitions.

The application process involves obtaining your criminal record from the RCMP, obtaining court documents for each conviction, gathering proof of good conduct (employer letters, community involvement), completing the detailed application form, paying the application fee, and submitting to the Parole Board of Canada. The process typically takes 6 to 12 months. There is no guarantee of approval—the Parole Board exercises discretion.

Important limitations include that sexual offences against minors are flagged on vulnerable sector checks even after a pardon, the United States does not recognize Canadian pardons for immigration purposes, and a record suspension can be revoked if you commit a new offence.

File Destruction

If your charges were withdrawn, dismissed, stayed, or you were acquitted, you should not have a conviction record. However, fingerprints and photographs taken during the arrest process may remain in police databases. You can apply to have these records destroyed by applying to the RCMP for purge of non-conviction records and to the relevant police service for local police records. This process is important because these records can appear on some background checks, particularly at the local level.

Strategic Considerations When Facing Charges

If you are currently facing criminal charges, the long-term impact on your employment should be a key consideration in your defence strategy.

For eligible offences, your lawyer should advocate for a discharge rather than a conviction, even if the sentence is otherwise the same.

A conviction for a less serious offence may have fewer employment consequences. For example, negotiating an impaired driving charge down to careless driving (a provincial offence, not criminal) avoids a criminal record entirely.

Certain plea resolutions may be less damaging to professional standing. Regulatory bodies care about the specific circumstances, not just the legal outcome.

Building a record of rehabilitation—treatment completion, community involvement, positive employment—will strengthen future applications for record suspensions or explanations to employers.
  `
};

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  
  const post = blogPosts.find(p => p.slug === slug);
  const content = slug ? blogContent[slug] : null;
  
  if (!post || !content) {
    return <Navigate to="/blog" replace />;
  }

  // Generate Article Schema
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": post.title,
    "description": post.excerpt,
    "datePublished": post.date,
    "dateModified": post.date,
    "author": {
      "@type": "Person",
      "name": "Mira Bhandari",
      "url": "https://miralaw.ca",
      "jobTitle": "Criminal Defence Lawyer"
    },
    "publisher": {
      "@type": "LegalService",
      "name": "Mira Law",
      "url": "https://miralaw.ca",
      "logo": {
        "@type": "ImageObject",
        "url": "https://miralaw.ca/favicon.png"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://miralaw.ca/blog/${slug}`
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title={post.title}
        description={post.excerpt}
        canonical={`https://miralaw.ca/blog/${slug}`}
        ogType="article"
        articlePublishedTime={post.date}
        articleAuthor="Mira Bhandari"
      />
      
      {/* JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      
      <Header />
      
      <main className="pt-40 md:pt-48">
        <article>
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
              <div className="max-w-3xl mx-auto">
                <div 
                  className="text-muted-foreground leading-relaxed"
                  dangerouslySetInnerHTML={{ 
                    __html: content
                      .split('\n\n')
                      .filter(p => p.trim())
                      .map(p => {
                        const trimmed = p.trim();
                        // Check if it's a heading (single line, no period at end, under 80 chars)
                        if (!trimmed.includes('\n') && trimmed.length < 80 && !trimmed.endsWith('.') && !trimmed.startsWith('-') && !trimmed.match(/^\d+\./)) {
                          return `<h3 class="font-heading text-xl font-semibold text-foreground mt-12 mb-4">${trimmed}</h3>`;
                        }
                        return `<p class="mb-6 text-base leading-7">${trimmed}</p>`;
                      })
                      .join('')
                  }}
                />
              </div>
              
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
                  Book a Free Consultation
                </Link>
              </div>
            </div>
          </section>
        </article>
      </main>

      <Footer />
    </div>
  );
};

export default BlogPost;