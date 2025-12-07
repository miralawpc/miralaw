import { useParams, Link, Navigate } from 'react-router-dom';
import { Calendar, ArrowLeft, Clock } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { blogPosts } from './Blog';

const blogContent: Record<string, string> = {
  'what-to-do-if-arrested': `
## Your Rights Upon Arrest Under the Canadian Charter

When police place you under arrest in Ontario, you are immediately protected by Sections 7 through 14 of the Canadian Charter of Rights and Freedoms. These constitutional protections exist because the state wields enormous power, and our legal system recognizes that individuals need safeguards against potential abuses of that power.

### Section 10(a): The Right to Know Why You Are Being Arrested

The moment you are detained or arrested, police must promptly inform you of the reasons for your arrest. This is not a mere formality—it is a constitutional requirement established in cases like R. v. Evans (1991). The information must be clear enough that you understand the substance of the allegations against you. If police fail to do this, any evidence obtained afterward may be excluded at trial under Section 24(2) of the Charter.

### Section 10(b): The Right to Counsel

This is arguably your most important right upon arrest. You have the right to retain and instruct counsel without delay, and to be informed of that right. The Supreme Court of Canada in R. v. Brydges (1990) established that police must also inform you of the availability of Legal Aid and duty counsel services.

Once you invoke your right to counsel, police must:

1. **Provide you with a reasonable opportunity to contact a lawyer** - This includes access to a telephone in private
2. **Cease questioning you** - Police must hold off on any investigative procedures until you have had the chance to speak with counsel
3. **Not attempt to elicit incriminating statements** - This protection extends to both direct questioning and more subtle techniques

The only exception is for roadside breath demands in impaired driving cases, where the Supreme Court has held that the right to counsel is suspended for this limited purpose.

### The Right to Remain Silent

While not explicitly stated in Section 10, the right to silence is a fundamental principle of Canadian criminal law, derived from Section 7 of the Charter (the right to life, liberty, and security of the person). The Supreme Court confirmed in R. v. Hebert (1990) that the state cannot use its superior power to override an individual's decision to remain silent.

What does this mean practically?

- You must identify yourself to police (name and address)
- Beyond that, you are not obligated to answer any questions
- Your silence cannot be used against you at trial
- Police cannot use tricks or undercover officers to circumvent your decision to remain silent

### What You Should Do: A Step-by-Step Guide

**Immediately upon arrest:**

1. **Stay calm and comply physically with the arrest** - Resisting arrest is a separate criminal offence under Section 129 of the Criminal Code, and it will only make your situation worse
2. **Clearly and unambiguously state: "I want to speak to a lawyer"** - Use these exact words. Do not say "maybe I should talk to a lawyer" or "do you think I need a lawyer?"
3. **After invoking your right to counsel, remain silent** - Politely decline to answer questions by saying "I will not be answering any questions until I speak with my lawyer"

**At the police station:**

4. **Contact a criminal defence lawyer immediately** - If you do not have a lawyer, call duty counsel (the number will be provided to you) as a temporary measure, but retain private counsel as soon as possible
5. **Do not consent to searches** - If police ask for permission to search your home, vehicle, or electronic devices, politely decline. Say: "I do not consent to any searches"
6. **Do not provide statements, written or recorded** - Even if police suggest it will help you, providing a statement almost never benefits the accused

**Document everything you can remember:**

7. **Note the names and badge numbers of officers involved**
8. **Remember the timeline of events** - When were you stopped? When were you read your rights? When did you first request a lawyer?
9. **Recall what was said** - Both by you and by the officers

### Common Mistakes That Damage Cases

**Mistake #1: Trying to explain yourself**

Many people believe that if they just explain what happened, police will understand and let them go. This virtually never happens. Police are trained interrogators who use sophisticated psychological techniques. Even truthful statements can be taken out of context, misremembered, or used to build a case against you.

**Mistake #2: Believing police promises**

Police are legally permitted to lie to you during investigations. Promises that "things will go easier if you cooperate" are not binding and often not true. The only person whose advice you should trust is your own lawyer.

**Mistake #3: Consenting to searches**

If police had the legal authority to search, they would not be asking for your permission. When you consent, you waive important constitutional protections and make it much harder to challenge any evidence found.

**Mistake #4: Talking to cellmates or friends**

Conversations with cellmates are not privileged and can be used against you. Similarly, phone calls from jail (except to your lawyer) are recorded. Do not discuss your case with anyone except your lawyer.

### The Importance of Early Legal Intervention

The decisions you make in the first hours after arrest can determine the outcome of your entire case. Evidence can be preserved or lost, Charter arguments can be strengthened or waived, and the foundation for your defence is established in these critical early moments. Contact a criminal defence lawyer immediately—most offer 24/7 emergency lines for exactly this reason.
  `,
  'understanding-bail-process': `
## The Constitutional Right to Bail in Canada

Section 11(e) of the Canadian Charter of Rights and Freedoms guarantees that any person charged with an offence has the right "not to be denied reasonable bail without just cause." This constitutional protection reflects a fundamental principle: in Canada, you are presumed innocent until proven guilty, and pre-trial detention should be the exception, not the rule.

### The Legal Framework: The Criminal Code and Bail

The bail provisions are found in Part XVI of the Criminal Code, specifically Sections 493 to 529. These sections were significantly amended by Bill C-75 in 2019, which reinforced the "ladder principle"—the idea that release should be on the least restrictive terms necessary.

### Types of Release: The Ladder Principle

The law requires police and courts to consider release options in a specific order, starting with the least restrictive:

**1. Release by Police (Section 498-499)**

For many offences, police have the authority to release you directly from the station. This can take several forms:

- **Appearance Notice**: A simple document requiring you to appear in court on a specified date
- **Undertaking to Police**: Release with conditions (such as no contact with complainants, curfews, or abstaining from alcohol)
- **Release on recognizance**: A promise to pay a specified amount if you fail to appear (no money is deposited upfront)

**2. Release by a Justice (Bail Hearing)**

If police do not release you, you must be brought before a Justice of the Peace or Judge within 24 hours (or as soon as practicable) for a bail hearing, known formally as a "show cause" hearing.

### The Three Grounds for Detention

At a bail hearing, the Crown can argue for your detention on three grounds, established in Section 515(10) of the Criminal Code:

**Primary Ground (Section 515(10)(a)): Ensuring Attendance in Court**

The Crown argues you are a flight risk. Factors considered include:

- Your ties to the community (family, employment, property ownership)
- Your criminal record, particularly any history of failing to appear
- Your residency status in Canada
- The strength of the Crown's case (ironically, a weak case can be a flight risk factor)

**Secondary Ground (Section 515(10)(b)): Protection of Public Safety**

The Crown argues you pose a danger to the public or specific individuals. This is often the most contested ground, particularly in cases involving allegations of violence. Factors include:

- The nature and circumstances of the alleged offence
- Your criminal history, especially for similar offences
- Any history of domestic violence
- Whether the alleged offence was committed while on bail for another matter

**Tertiary Ground (Section 515(10)(c)): Maintaining Confidence in the Justice System**

This is the most controversial ground, used only in exceptional circumstances. The Crown must show that detention is necessary to maintain public confidence in the administration of justice, considering:

- The apparent strength of the prosecution's case
- The gravity of the offence
- The circumstances surrounding its commission
- The potential for a lengthy prison sentence

The Supreme Court in R. v. St-Cloud (2015) emphasized this ground should be used sparingly and only where release would shock the conscience of reasonable, informed members of the public.

### Reverse Onus Situations

In certain serious cases, the burden shifts to you to show why you should be released. These "reverse onus" situations include:

- Murder charges
- Certain firearms offences
- Criminal organization offences
- Terrorism offences
- Offences allegedly committed while already on bail for another indictable offence
- Allegations of intimate partner violence where you have a prior conviction for violence against an intimate partner

### Building a Strong Bail Plan

A successful bail plan addresses the Crown's concerns directly. Key components include:

**A Suitable Surety**

A surety is someone who agrees to supervise you and ensure compliance with your bail conditions. The ideal surety:

- Has no criminal record (or a very dated one)
- Knows you well enough to exercise meaningful supervision
- Has sufficient financial resources to pledge (though actual cash deposits are rare)
- Understands the seriousness of their obligation
- Can articulate a plan for supervision

**A Stable Residence**

The court wants to know you have a fixed address where you can be located. Living with your surety is often preferred.

**Employment or Education**

Demonstrating that you have productive activities and reasons to remain in the community strengthens your application.

**Addressing Specific Concerns**

If the allegation involves alcohol, proposing abstention and treatment shows the court you are taking the matter seriously. If it involves an alleged victim, robust no-contact provisions are essential.

### The Bail Hearing Process

**Timing**: You have the right to a bail hearing within 24 hours of arrest, though it is sometimes strategically advisable to adjourn to prepare a stronger application.

**Evidence**: Bail hearings operate on relaxed evidentiary rules. The Crown typically reads in a summary of allegations (the "synopsis") and your criminal record. Defence counsel can call witnesses (including proposed sureties) and present documentary evidence.

**Decision**: The Justice will either release you (with or without conditions), detain you, or in some cases, order a detention review at a later date.

### If Bail Is Denied: Your Options

A denial of bail is not the end. You can:

1. **Seek a bail review** before a Superior Court Judge under Section 520/521
2. **Bring a new bail application** if circumstances have changed (e.g., a new surety, changed living arrangements)
3. **Apply for release pending appeal** if you are ultimately convicted

### Why Legal Representation Matters

Studies consistently show that accused persons represented by counsel at bail hearings are significantly more likely to be released, and on less restrictive conditions. An experienced criminal defence lawyer knows how to:

- Prepare sureties for cross-examination
- Anticipate and address Crown concerns
- Present your case in the most favourable light
- Navigate the procedural requirements efficiently
  `,
  'impaired-driving-charges': `
## Impaired Driving: Understanding Canada's Most Prosecuted Criminal Offence

Impaired driving offences carry some of the most severe consequences in Canadian criminal law, including mandatory minimum sentences, lengthy driving prohibitions, and far-reaching collateral consequences. The legal landscape has also changed dramatically with Bill C-46 (2018), which introduced new offences and expanded police powers.

### The Current Legal Framework

Impaired driving offences are found in Sections 320.14 to 320.19 of the Criminal Code. The main offences are:

**1. Impaired Operation (Section 320.14(1)(a))**

Operating a conveyance (vehicle, vessel, aircraft, or railway equipment) while your ability to operate is impaired to any degree by alcohol, drugs, or a combination.

"Impaired to any degree" is a low threshold—the Crown does not need to prove you were "drunk," only that your ability to operate was affected.

**2. Operation Over 80 mg (Section 320.14(1)(b))**

Operating a conveyance with a blood alcohol concentration (BAC) equal to or exceeding 80 mg of alcohol per 100 ml of blood within two hours of ceasing to operate.

Note the critical change: under the old law, your BAC had to be over 80 at the time of driving. Now, it is an offence to be over 80 within two hours of driving, regardless of when you consumed alcohol.

**3. Drug-Impaired Driving (Section 320.14(1)(c) and (d))**

Operating with blood drug concentrations exceeding prescribed limits. For THC (cannabis), the limits are:

- 2 to 5 nanograms per ml of blood: summary conviction offence
- 5 nanograms or more: hybrid offence with higher penalties
- Combined THC and alcohol: 50 mg alcohol + 2.5 nanograms THC

**4. Refusal or Failure to Comply (Section 320.15)**

Failing or refusing to comply with a demand for breath samples, blood samples, or physical coordination tests. This offence carries the same penalties as impaired driving—there is no advantage to refusing.

**5. Impaired Operation Causing Bodily Harm or Death (Sections 320.14(2) and (3))**

These are among the most serious offences in the Criminal Code. Impaired driving causing death can result in life imprisonment.

### Mandatory Minimum Sentences

Unlike most criminal offences, impaired driving carries mandatory minimum penalties that judges cannot reduce:

**First Offence:**

- Minimum $1,000 fine
- Minimum 1-year driving prohibition (federal)
- Criminal record

**Second Offence:**

- Minimum 30 days imprisonment
- Minimum 2-year driving prohibition
- Criminal record

**Third or Subsequent Offence:**

- Minimum 120 days imprisonment
- Minimum 3-year driving prohibition (can be lifetime)
- Criminal record

For impaired causing bodily harm, there are no minimums but maximums increase to 14 years (or 10 for summary conviction). For impaired causing death, the maximum is life imprisonment.

### Approved Screening Devices and Evidentiary Breath Tests

Police can demand a breath sample using an Approved Screening Device (ASD) at the roadside if they have reasonable suspicion you have alcohol in your body. Under Bill C-46, police can now demand an ASD sample from any driver they lawfully stop, even without suspicion—though this "mandatory alcohol screening" provision is being challenged in courts.

If you fail or register a "warn" on the ASD, police will demand you accompany them to provide evidentiary breath samples on an Approved Instrument at the station. Two samples are taken, at least 15 minutes apart, and the lower reading is used as evidence.

### Drug Recognition Evaluations

For suspected drug impairment, police may demand:

1. Standardized Field Sobriety Tests (SFST) at the roadside
2. Evaluation by a Drug Recognition Expert (DRE) at the station
3. Blood or urine samples for laboratory analysis

DRE evaluations are complex 12-step assessments that trained officers use to identify drug categories causing impairment. Their reliability is frequently challenged in court.

### Defences to Impaired Driving Charges

Every case is unique, but common defence strategies include:

**Charter Violations**

- Was there a lawful basis for the initial stop?
- Was the ASD demand made with reasonable suspicion (for pre-C-46 cases)?
- Were you informed of your right to counsel?
- Were you given a reasonable opportunity to contact a lawyer?
- Were delays in the breath testing process unreasonable?

If Charter rights are violated, evidence may be excluded under Section 24(2), potentially resulting in acquittal.

**Challenging the Breath Test Results**

- Was the Approved Instrument properly maintained and calibrated?
- Was the operator qualified and did they follow proper procedures?
- Can you raise a reasonable doubt about the accuracy of the readings?
- Did you consume alcohol after driving but before testing (the "bolus drinking" defence)?

**Challenging Impairment Evidence**

- Are the observations of impairment consistent with the alleged BAC?
- Could physical symptoms be explained by other factors (fatigue, medical conditions, nervousness)?
- Was the driving actually erratic, or is there another explanation?

**Identity and Care or Control**

- Can the Crown prove you were the driver?
- If charged with "care or control" while parked, can you establish you had no intention to drive?

### Collateral Consequences Beyond the Criminal Case

An impaired driving conviction affects far more than your criminal record:

**Driving Prohibitions and Ignition Interlock**

Federal driving prohibitions run from 1 year to life. Provincial administrative penalties often add further suspensions. To regain your license, most provinces require participation in an ignition interlock program (a device that requires a breath sample before the vehicle will start) for at least one year.

**Insurance Consequences**

Your insurance rates will increase dramatically—often 3 to 5 times higher—for years after a conviction. Some insurers will refuse to cover you entirely, requiring you to obtain high-risk insurance.

**Travel Restrictions**

The United States treats impaired driving as a serious offence. A conviction can render you inadmissible to the US, requiring a formal waiver application to enter. This process is expensive, time-consuming, and not guaranteed.

**Employment Consequences**

A criminal record can affect employment, particularly in fields requiring driving or security clearances. Professional licensing bodies (for lawyers, doctors, nurses, teachers, etc.) must be notified of criminal convictions.

### Why Early Legal Intervention Is Critical

Impaired driving cases are document-intensive. Your lawyer needs to obtain disclosure promptly, including:

- The Certificate of Analysis
- Approved Instrument maintenance and calibration records
- Officer training records
- Video footage (if available)
- Communications logs

Some evidence (like dispatch recordings) may be destroyed after a limited time. Engaging counsel immediately ensures that all relevant evidence is preserved for your defence.
  `,
  'criminal-record-employment': `
## How a Criminal Record Affects Your Career: A Comprehensive Guide

A criminal record can create significant barriers to employment, professional licensing, and career advancement. Understanding exactly how criminal records work in Canada—and what options exist for managing their impact—is essential for anyone facing charges or living with a past conviction.

### What Exactly Is a Criminal Record?

In Canada, a criminal record is created when you are convicted of an offence under the Criminal Code or certain other federal statutes. It is maintained by the Royal Canadian Mounted Police (RCMP) in the Canadian Police Information Centre (CPIC) database.

Importantly, arrests, charges, and even acquittals can also appear in police databases, though they are not technically part of your "criminal record." This distinction matters for background checks.

### Types of Background Checks

Employers use different levels of background checks depending on the position:

**1. Criminal Record Check (Basic)**

This search checks the CPIC database for convictions. It will reveal:

- Convictions for which no record suspension (pardon) has been granted
- Outstanding charges and warrants
- Certain court orders (peace bonds, probation)

It will NOT typically reveal:

- Pardoned convictions
- Absolute or conditional discharges (after the applicable waiting period)
- Withdrawn or dismissed charges
- Acquittals

**2. Criminal Record and Judicial Matters Check**

This more detailed check includes everything in a basic check plus:

- Outstanding charges
- Judicial orders (probation, prohibition orders)
- Certain non-conviction dispositions

**3. Vulnerable Sector Check**

Required for positions involving children or vulnerable adults, this is the most comprehensive check. It includes:

- Everything in the judicial matters check
- A flag for any record suspension for sexual offences (requiring further investigation)
- Local police records, which may include contact with police even without charges

### Sectors Most Affected by Criminal Records

Certain industries have heightened scrutiny for criminal records:

**Healthcare**

Regulated health professions (nurses, physicians, pharmacists, etc.) require disclosure of criminal records to their regulatory colleges. A record does not automatically bar you from practicing, but it triggers a review process. Offences involving dishonesty, violence, or sexual misconduct are viewed most seriously.

**Education**

Teachers and school employees typically require vulnerable sector checks. Convictions for violence, sexual offences, or drug trafficking are often disqualifying. Regulatory bodies may also impose conditions or suspensions.

**Financial Services**

Banks, investment firms, and insurance companies conduct thorough background checks. Offences involving fraud, theft, or dishonesty are particularly problematic. IIROC and other regulators must be notified of criminal convictions.

**Law and Law Enforcement**

Lawyers must disclose criminal convictions to their law society. Police services require extensive background checks and typically will not hire anyone with a criminal record.

**Transportation**

Commercial drivers, pilots, and those working at airports or ports require clean records for security clearances. Impaired driving convictions are especially relevant for driving-related positions.

**Government and Security**

Federal government positions often require security clearances. Even old or minor convictions can affect clearance eligibility.

### Your Rights as a Job Applicant

The Ontario Human Rights Code provides important protections:

**Pardoned Offences**

It is discriminatory for an employer to refuse to hire you based on a pardoned conviction. If you have received a record suspension, you are not required to disclose that conviction.

**Relevance Requirement**

Even for non-pardoned convictions, employers can only consider records that are reasonably related to the job. A 20-year-old theft conviction may not be relevant to a current accounting position, particularly if you can demonstrate rehabilitation.

**Duty to Accommodate**

In some circumstances, employers have a duty to accommodate employees with criminal records, particularly if the record is related to a disability (such as addiction).

### Discharges: Absolute and Conditional

Not all criminal convictions result in a permanent record. For less serious offences, courts can grant:

**Conditional Discharge**

You are found guilty but not convicted. You must complete a period of probation. After completing the conditions and waiting one year (for summary offences) or three years (for indictable offences), the discharge is removed from CPIC.

**Absolute Discharge**

Same as conditional, but with no probation conditions. The discharge is removed from CPIC after one year.

Discharges appear on vulnerable sector checks during the waiting period but should not appear afterward.

### Record Suspensions (Pardons)

A record suspension (formerly called a pardon) seals your criminal record from most background checks. It does not erase the record—it still exists—but it is kept separate from regular CPIC searches.

**Eligibility Waiting Periods (from completion of sentence):**

- Summary conviction offences: 5 years
- Indictable offences: 10 years

The waiting period begins when you have completed all elements of your sentence, including fines, probation, and any driving prohibitions.

**Application Process:**

1. Obtain your criminal record from the RCMP
2. Obtain court documents for each conviction
3. Gather proof of good conduct (employer letters, community involvement)
4. Complete the detailed application form
5. Pay the application fee ($50 in 2023, though this may change)
6. Submit to the Parole Board of Canada

The process typically takes 6 to 12 months. There is no guarantee of approval—the Parole Board exercises discretion.

**Limitations of Record Suspensions:**

- Sexual offences against minors are flagged on vulnerable sector checks even after a pardon
- The United States does not recognize Canadian pardons for immigration purposes
- A record suspension can be revoked if you commit a new offence

### File Destruction: When Records Should Not Exist

If your charges were withdrawn, dismissed, stayed, or you were acquitted, you should not have a conviction record. However, fingerprints and photographs taken during the arrest process may remain in police databases.

You can apply to have these records destroyed:

1. For RCMP records: Apply to the RCMP for purge of non-conviction records
2. For local police records: Apply to the relevant police service

This process is important because these records can appear on some background checks, particularly at the local level.

### Strategic Considerations When Facing Charges

If you are currently facing criminal charges, the long-term impact on your employment should be a key consideration in your defence strategy:

**Seeking Discharges**

For eligible offences, your lawyer should advocate for a discharge rather than a conviction, even if the sentence is otherwise the same.

**Negotiating Reduced Charges**

A conviction for a less serious offence may have fewer employment consequences. For example, negotiating an impaired driving charge down to careless driving (a provincial offence, not criminal) avoids a criminal record entirely.

**Protecting Professional Licenses**

Certain plea resolutions may be less damaging to professional standing. Regulatory bodies care about the specific circumstances, not just the legal outcome.

**Documentation for Future Applications**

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
                    .replace(/^## (.*)$/gm, '<h2 class="font-heading text-2xl font-semibold text-foreground mt-10 mb-4">$1</h2>')
                    .replace(/^### (.*)$/gm, '<h3 class="font-heading text-xl font-semibold text-foreground mt-8 mb-3">$1</h3>')
                    .replace(/\*\*(.*?)\*\*/g, '<strong class="text-foreground font-medium">$1</strong>')
                    .replace(/^- (.*)$/gm, '<li class="ml-4">$1</li>')
                    .replace(/^(\d+)\. (.*)$/gm, '<li class="ml-4"><span class="text-primary font-medium">$1.</span> $2</li>')
                    .split('\n\n')
                    .map(p => p.trim().startsWith('<') ? p : p.trim() ? `<p>${p}</p>` : '')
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