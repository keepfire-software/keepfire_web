import Link from "next/link";
import { siteConfig, topicPages } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-container site-footer-inner">
        <nav aria-label="Footer navigation">
          <Link href="/">Home</Link>
          {topicPages.map(({ href, label }) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
        </nav>
        <span>&copy; {new Date().getFullYear()} {siteConfig.name}</span>
        <span>
          Helping HVAC companies recover revenue and keep customer commitments.
        </span>
      </div>
    </footer>
  );
}
