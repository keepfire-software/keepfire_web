import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ActionLink } from "@/components/ui/action-link";
import { JsonLd } from "@/components/json-ld";
import { freeAssessmentLinkProps, siteConfig, topicPages } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import Link from "next/link";
import styles from "./page.module.css";

const title = "HVAC Missed Call & Estimate Follow-Up Software | Keepfire";

export const metadata = pageMetadata({
  title,
  description: siteConfig.description,
  path: "/",
});

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      url: siteConfig.url,
      logo: `${siteConfig.url}/keepfire_logo.png`,
      email: "support@keepfire.app",
    },
    {
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,
      name: siteConfig.name,
      url: siteConfig.url,
      publisher: { "@id": `${siteConfig.url}/#organization` },
    },
    {
      "@type": "SoftwareApplication",
      name: siteConfig.name,
      url: siteConfig.url,
      description: siteConfig.description,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      publisher: { "@id": `${siteConfig.url}/#organization` },
      offers: {
        "@type": "Offer",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          minPrice: 500,
          priceCurrency: "USD",
          unitText: "month",
        },
      },
    },
  ],
};

const navItems = [
  { href: "#how-it-helps", label: "How it helps" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
] as const;

const benefits = [
  [
    "01",
    "Recover missed opportunities",
    "Missed calls and outstanding estimates become actionable work instead of lost revenue.",
  ],
  [
    "02",
    "Keep jobs moving",
    "Give your team a clear view of which customers need a callback, an update, or further attention.",
  ],
  [
    "03",
    "See the impact",
    "See what Keepfire caught, what your team resolved, and how much revenue was recovered.",
  ],
] as const;

const included = [
  [
    "Callback, estimate, and customer follow-up",
    "Available workflows depend on your shop's needs, existing software, and implementation scope.",
  ],
  ["Clear ownership of outstanding work", ""],
  [
    "Phone integration and staff text alerts",
    "Supported connection methods include conditional forwarding, tracking numbers, and compatible phone-provider events. Text alerts are sent only to opted-in staff.",
  ],
  ["Done-for-you setup and configuration", ""],
  ["Owner onboarding and team training", ""],
  ["Launch support", "Reasonable efforts to respond promptly Monday–Friday, 9 am–5 pm Eastern, excluding holidays. Critical incidents outside those hours are handled on a best-effort basis. Availability, response and resolution times are not guaranteed."],
] as const;

const terms = [
  "Month-to-month from go-live",
  "Up to 15 active users and one agreed phone integration",
  "Additional numbers quoted individually",
] as const;

const usageCosts = "Staff text alert functionality is included in your subscription. Phone and messaging usage charges are billed separately at cost each month and are nonrefundable.";

const refundOffer = "Ask within 30 days of going live and we’ll refund your first subscription payment and any implementation fee paid, no questions asked.";

const questions = [
  [
    "When can I get started?",
    "We’re booking free assessments now. We’ll talk through your shop’s setup and find a launch date that works for you.",
  ],
  [
    "How does setup work?",
    "We start with a free assessment of your shop's current processes to identify where Keepfire could recover revenue and improve customer follow-through.\n\nIf you're a good fit, we'll configure Keepfire around your existing tools and workflows, connect the agreed integrations, and train your team.\n\nYour subscription begins when you go live. If you're not satisfied, you can request a refund of your first subscription payment and any implementation fee paid within 30 days of going live. Separate text and phone usage charges are nonrefundable.",
  ],
  [
    "Can I keep my phone number?",
    "Usually, yes. We’ll check what your phone provider supports before we change anything.",
  ],
  [
    "What will it cost?",
    "Starting at $500 a month from go-live, plus phone charges. We waive the $1,000 setup fee for our first five customers.",
  ],
  [
    "How does the 30-day refund work?",
    "Email us within 30 days of going live for a refund of your first month and any setup fee you paid. Phone charges aren’t refundable.",
  ],
  [
    "Can I cancel anytime?",
    "Yes. Cancel through Stripe and you’ll keep access through the end of your paid month.",
  ],
] as const;

export default function Home() {
  return (
    <div className={styles.page}>
      <JsonLd data={structuredData} />
      <SiteHeader navItems={navItems} />

      <main>
        <section className={styles.hero}>
          <div className={`site-container ${styles.heroGrid}`}>
            <div className={styles.intro}>
              <div className={styles.eyebrow}>
                <span>NOW SELECTING OUR FIRST 5 HVAC COMPANIES</span>
              </div>
              <h1>Stop losing jobs you should have won.</h1>
              <p className={styles.lead}>
                <strong>Win more of the business coming your way.</strong>
                <br></br>A homeowner calls while your office is busy. A technician spends an hour putting together an estimate. Nobody follows up, and you lose the job to a competitor.
              </p>
              <p className={styles.lead}>
                <strong>Know your customers are being taken care of.</strong>
                <br></br>Between incoming calls, scheduling, dispatching, and customer updates, your office already has enough to manage.
              </p>
              <p className={styles.lead}>
                Keepfire gives you and your team one place to see what needs attention, who&apos;s handling it, and what&apos;s been taken care of.
              </p>
              <div className={styles.actions}>
                <ActionLink {...freeAssessmentLinkProps}>
                  Book a free assessment{" "}
                  <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true" />
                </ActionLink>
              </div>
            </div>

            <aside className={styles.pricing} aria-label="Launch pricing">
              <div>
                <p className={styles.eyebrow}>Launch pricing</p>
                <div className={styles.price}>
                  <span className={styles.pricePrefix}>Starting at</span>
                  <span className={styles.priceValue}>$500</span>
                  <span className={styles.priceUnit}>/ month</span>
                </div>
                <p className={styles.refund}>
                  {refundOffer}
                </p>

                <div className={styles.offer}>
                  <p className={styles.eyebrow}>Founding launch offer</p>
                  <p className={styles.offerLabel}>One-time implementation fee</p>
                  <div className={styles.offerAmount}>
                    <s aria-label="Regular implementation fee: $1,000">
                      $1,000
                    </s>
                    <span aria-label="Launch implementation fee: $0">$0</span>
                  </div>
                  <p className={styles.offerLimit}>
                    We&apos;re waiving implementation for our first 5 customers.
                  </p>
                </div>

                <ul className={styles.inclusions}>
                  {terms.map((term) => (
                    <li key={term}>
                      <Check size={16} strokeWidth={1.75} aria-hidden="true" />
                      {term}
                    </li>
                  ))}
                </ul>
                <p className={styles.usage}>{usageCosts}</p>

                <ActionLink {...freeAssessmentLinkProps} className={styles.cardAction}>
                  Book a free assessment
                </ActionLink>
                <p className={styles.finePrint}>
                  No card. No setup commitment on the call.
                </p>
              </div>
            </aside>
          </div>
        </section>

        <section id="how-it-helps" className={styles.benefits}>
          <div className={`site-container ${styles.benefitGrid}`}>
            {benefits.map(([number, title, description]) => (
              <article key={number} className={styles.benefit}>
                <span className={styles.eyebrow}>{number}</span>
                <h2 className={styles.benefitTitle}>{title}</h2>
                <p className={styles.benefitCopy}>{description}</p>
              </article>
            ))}
          </div>
          <div className={`site-container ${styles.topicLinks}`}>
            {topicPages.map(({ href, label }) => (
              <Link key={href} href={href}>
                {label}
                <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>

        <section className={styles.included}>
          <div className={`site-container ${styles.includedGrid}`}>
            <div className={styles.includedIntro}>
              <p className={styles.eyebrow}>What you get</p>
              <h2 className={styles.includedTitle}>
                What Keepfire brings to your shop
              </h2>
              <p className={styles.includedLead}>
                Your exact setup and included capabilities are confirmed during your free assessment, before you commit.
              </p>
              <ul className={styles.includedList}>
                {included.map(([label, detail]) => (
                  <li key={label}>
                    <span className={styles.includedLabel}>{label}</span>
                    {detail ? (
                      <span className={styles.includedDetail}>{detail}</span>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>

            <aside
              id="pricing"
              className={styles.summary}
              aria-label="Launch pricing summary"
            >
              <p className={styles.summaryLead}>Subscription from go-live</p>
              <div className={styles.price}>
                <span className={styles.pricePrefix}>Starting at</span>
                <span className={styles.priceValue}>$500</span>
                <span className={styles.priceUnit}>/ month</span>
              </div>

              <p className={styles.setup}>
                <s aria-label="Regular setup fee: $1,000">$1,000</s>
                <span className={styles.setupNote}>setup one-time</span>
              </p>
              <p className={styles.waived}>
                <Check size={14} strokeWidth={1.75} aria-hidden="true" />
                Waived for our first 5 customers
              </p>

              <ul className={styles.terms}>
                {terms.map((term) => (
                  <li key={term}>
                    <Check size={16} strokeWidth={1.75} aria-hidden="true" />
                    {term}
                  </li>
                ))}
              </ul>

              <p className={styles.usage}>{usageCosts}</p>
              <p className={styles.refund}>{refundOffer}</p>

              <div className={styles.payback}>
                <p className={styles.paybackLead}>
                  At a 50% gross margin, $1,000 recovered covers the monthly subscription. Phone charges and implementation, if applicable, are additional.
                </p>
                <p className={styles.paybackMath}>
                  <span className={styles.paybackValue}>$1,000</span> in
                  recovered revenue &times;{" "}
                  <span className={styles.paybackValue}>50%</span> gross margin
                  = <span className={styles.paybackResult}>$500</span>
                </p>
                <p className={styles.paybackNote}>gross profit</p>
              </div>
            </aside>
          </div>
        </section>

        <section className={styles.launch}>
          <div className={`site-container ${styles.launchGrid}`}>
            <h2>We&apos;re opening Keepfire to our first 5 HVAC companies.</h2>
            <div>
              <p className={styles.launchCopy}>
                Book a free assessment and we&apos;ll figure out whether Keepfire
                actually makes sense for your shop. If we can&apos;t see a
                credible path to Keepfire paying for itself, I&apos;ll tell you
                not to use it.
              </p>
              <p className={styles.launchNote}>
                Your number stays yours. Your existing tools stay in place.
              </p>
            </div>
          </div>
        </section>

        <section id="faq" className={styles.faq}>
          <div className={`site-container ${styles.faqInner}`}>
            <h2>Launch Q&A</h2>
            <div className={styles.questions}>
              {questions.map(([question, answer]) => (
                <details key={question}>
                  <summary>
                    <span>{question}</span>
                    <ChevronDown
                      size={18}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </summary>
                  {answer.split("\n\n").map((paragraph) => (
                    <p key={paragraph} className={styles.answer}>
                      {paragraph}
                    </p>
                  ))}
                </details>
              ))}
            </div>
            <p className={styles.faqContact}>
              Still have a question? Contact{" "}
              <a href="mailto:support@keepfire.app">support@keepfire.app</a>
            </p>
          </div>
        </section>

        <section className={styles.closing}>
          <div className="site-container">
            <h2>See what your current process is letting through.</h2>
            <p className={styles.closingCopy}>
              Twenty minutes, no card, and an honest answer on whether Keepfire
              is worth your time.
            </p>
            <div className={styles.actions}>
              <ActionLink {...freeAssessmentLinkProps}>
                Book a free assessment
                <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true" />
              </ActionLink>
              <span className={styles.finePrint}>
                Starting at $500/month from go-live. Phone and messaging usage
                charges are billed separately at cost each month and are
                nonrefundable. Staff text alerts are included. $1,000 one-time
                implementation fee waived for our first 5 customers.
              </span>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
