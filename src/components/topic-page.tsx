import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { freeAssessmentLinkProps, siteConfig, topicPages } from "@/config/site";
import { JsonLd } from "./json-ld";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";
import { ActionLink } from "./ui/action-link";
import styles from "./topic-page.module.css";

const navItems = [
  { href: "/#how-it-helps", label: "How it helps" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#faq", label: "FAQ" },
] as const;

type TopicPageProps = {
  path: (typeof topicPages)[number]["href"];
  heading: string;
  lead: ReactNode;
  closing: { heading: string; copy: string };
  children: ReactNode;
};

export function TopicPage({ path, heading, lead, closing, children }: TopicPageProps) {
  const label = topicPages.find(({ href }) => href === path)!.label;

  return (
    <div className={styles.page}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${siteConfig.url}/` },
            { "@type": "ListItem", position: 2, name: label, item: `${siteConfig.url}${path}` },
          ],
        }}
      />
      <SiteHeader navItems={navItems} />
      <main>
        <article className={`site-container ${styles.article}`}>
          <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{label}</span>
          </nav>
          <h1>{heading}</h1>
          <p className={styles.lead}>{lead}</p>
          <div className={styles.body}>{children}</div>
        </article>
        <section className={styles.closing}>
          <div className="site-container">
            <h2>{closing.heading}</h2>
            <p>{closing.copy}</p>
            <ActionLink {...freeAssessmentLinkProps} className={styles.action}>
              Book a free assessment
              <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true" />
            </ActionLink>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
