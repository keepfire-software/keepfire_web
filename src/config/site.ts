export const siteConfig = {
  name: "Keepfire",
  description:
    "Keepfire helps small HVAC companies call back missed customers, follow up on estimates, and see who's handling what. Set up for you, from $500/month.",
  // The production host. keepfire.app redirects here, so canonicals and the sitemap must use www.
  url: "https://www.keepfire.app",
};

/** Search landing pages. The footer and sitemap both read this list. */
export const topicPages = [
  { href: "/hvac-missed-call-recovery", label: "HVAC missed call recovery" },
  { href: "/hvac-estimate-follow-up", label: "HVAC estimate follow-up" },
] as const;

export const freeAssessmentHref =
  "https://calendar.app.google/Mq4JkrSmuSv1k75j7";

export const freeAssessmentLinkProps = {
  href: freeAssessmentHref,
  target: "_blank",
  rel: "noopener noreferrer",
} as const;

