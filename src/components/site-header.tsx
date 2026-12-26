import Link from "next/link";
import { freeAssessmentLinkProps } from "@/config/site";
import { BrandLockup } from "./brand-lockup";
import { ActionLink } from "./ui/action-link";

type NavItem = {
  href: string;
  label: string;
};

type SiteHeaderProps = {
  divider?: "none" | "inner";
  navItems?: readonly NavItem[];
};

export function SiteHeader({
  divider = "none",
  navItems = [],
}: SiteHeaderProps) {
  return (
    <header className="site-header">
      <div
        className={`site-container site-header-inner ${divider === "inner" ? "border-b border-border" : ""}`}
      >
        <BrandLockup />

        {navItems.length > 0 ? (
          <nav aria-label="Primary navigation" className="site-nav">
            {navItems.map((item) =>
              // Next's Link ignores repeat clicks on the current hash; a native
              // anchor always scrolls back to its section.
              item.href.startsWith("#") ? (
                <a key={item.href} href={item.href}>
                  {item.label}
                </a>
              ) : (
                <Link key={item.href} href={item.href}>
                  {item.label}
                </Link>
              ),
            )}
          </nav>
        ) : null}

        <ActionLink
          {...freeAssessmentLinkProps}
          className="site-header-action"
          aria-label="Book a free assessment"
        >
          Book a free assessment
        </ActionLink>
      </div>
    </header>
  );
}
