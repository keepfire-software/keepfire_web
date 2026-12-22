import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ActionLink } from "@/components/ui/action-link";
import { fitCallLinkProps } from "@/config/site";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import styles from "./page.module.css";

const navItems = [
  { href: "#how-it-helps", label: "How it helps" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
] as const;

const benefits = [
  [
    "01",
    "Recover missed calls",
    "A missed call becomes work someone can see and own.",
  ],
  [
    "02",
    "Keep follow-up from disappearing",
    "Callbacks and agreed estimate follow-up stay visible until they are handled.",
  ],
  [
    "03",
    "Show you what it recovered",
    "You see what Keepfire caught and what came of it.",
  ],
] as const;

const included = [
  ["Missed-call recovery", ""],
  [
    "Callback and estimate follow-up",
    "Estimate follow-up is available by specific agreement, subject to setup and integration checks.",
  ],
  ["Clear owners for every follow-up", ""],
  [
    "Incoming calls and staff text alerts",
    "Connect eligible missed calls through conditional forwarding, a tracking number or verified phone-provider events. Keepfire pays for text alerts sent only to opted-in staff.",
  ],
  ["Done-for-you setup and configuration", ""],
  ["Owner onboarding and team training", ""],
  ["Launch support", "Reasonable efforts to respond promptly Monday–Friday, 9 am–5 pm Eastern, excluding holidays. Critical incidents outside those hours are handled on a best-effort basis. Availability, response and resolution times are not guaranteed."],
] as const;

const terms = [
  "Month-to-month from go-live",
  "Up to 15 active users and one agreed phone integration",
  "Additional numbers quoted individually",
  "Keepfire pays for staff text alerts",
] as const;

const usageCosts = "You pay all charges on your dedicated Twilio subaccount separately at month-end. These charges are nonrefundable.";

const refundOffer = "Ask within 30 days of going live and we’ll refund your first subscription payment and any implementation fee paid, no questions asked.";

const questions = [
  [
    "When can I get started?",
    "Fit calls are open now. We’re selecting the first 5 HVAC companies for launch and will schedule setup as launch slots open.",
  ],
  [
    "Can I keep my phone number?",
    "Yes, where supported. We can connect missed or busy calls through conditional forwarding, set up a tracking number that forwards to your current line, or use verified events from your phone provider. We’ll confirm compatibility and test routing with you before go-live.",
  ],
  [
    "What will it cost?",
    `The paid subscription starts at go-live, at $500/month for up to 15 active users and one agreed phone integration. Additional numbers are quoted individually. The $1,000 one-time implementation fee is waived for our first 5 customers. There is no free trial. ${usageCosts}`,
  ],
  [
    "How does the 30-day refund work?",
    `${refundOffer} Email ethanprice082@gmail.com to request a refund. Your request cancels renewal. We’ll coordinate safe restoration of your phone routing within seven days of your request or by the end of the original 30-day window, whichever comes first. If seven days or fewer remain, you can keep both app access and routing through the end of the window or stop sooner. ${usageCosts} Charges continue while routing remains active. If Keepfire cannot activate service, we refund all amounts paid.`,
  ],
  [
    "Can I cancel anytime?",
    "Yes. Ordinary cancellation stops renewal and lets you keep service through the paid billing period. Final Twilio subaccount charges are settled separately. We’ll coordinate safe restoration of your phone routing. Request a refund separately if eligible.",
  ],
  [
    "Can I book a call before setup is available?",
    "Absolutely. A 20-minute fit call is the best way to see whether Keepfire fits your shop and to hear the expected launch timing.",
  ],
] as const;

export default function Home() {
  return (
    <div className={styles.page}>
      <SiteHeader navItems={navItems} />

      <main>
        <section className={styles.hero}>
          <div className={`site-container ${styles.heroGrid}`}>
            <div className={styles.intro}>
              <div className={styles.eyebrow}>
                <span>NOW SELECTING OUR FIRST 5 HVAC COMPANIES</span>
              </div>
              <h1>You already paid to get that customer on the phone.</h1>
              <p className={styles.lead}>
                <strong>Some loose ends cost you revenue.</strong>
                <br></br>A missed call lands in the call log. An estimate sits
                in the system. A callback gets written down somewhere. Nobody
                clearly owns what happens next.
              </p>
              <p className={styles.lead}>
                <strong>Others cost you trust.</strong>
                <br></br>A customer waits for an update. A job stalls without a
                next step. Everyone assumes someone else handled it.
              </p>
              <p className={styles.lead}>
                Keepfire turns those loose ends into visible, owned work until
                they&apos;re actually handled.
              </p>
              <div className={styles.actions}>
                <ActionLink {...fitCallLinkProps}>
                  Book a 20-minute fit call{" "}
                  <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true" />
                </ActionLink>
              </div>
            </div>

            <aside className={styles.pricing} aria-label="Launch pricing">
              <div>
                <p className={styles.eyebrow}>Launch pricing</p>
                <div className={styles.price}>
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

                <ActionLink {...fitCallLinkProps} className={styles.cardAction}>
                  Book a 20-minute fit call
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
        </section>

        <section className={styles.included}>
          <div className={`site-container ${styles.includedGrid}`}>
            <div className={styles.includedIntro}>
              <p className={styles.eyebrow}>What you get</p>
              <h2 className={styles.includedTitle}>
                What Keepfire brings to your shop
              </h2>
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
                Book a fit call and we&apos;ll figure out whether Keepfire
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
                  <p className={styles.answer}>{answer}</p>
                </details>
              ))}
            </div>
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
              <ActionLink {...fitCallLinkProps}>
                Book a 20-minute fit call{" "}
                <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true" />
              </ActionLink>
              <span className={styles.finePrint}>
                $500/month from go-live plus separate, nonrefundable Twilio
                subaccount charges. $1,000 one-time implementation fee waived
                for our first 5 customers.
              </span>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
