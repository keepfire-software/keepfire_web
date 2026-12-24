import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-container site-footer-inner">
        <span>&copy; {new Date().getFullYear()} {siteConfig.name}</span>
        <span>
          Helping HVAC companies recover revenue and keep customer commitments.
        </span>
      </div>
    </footer>
  );
}
