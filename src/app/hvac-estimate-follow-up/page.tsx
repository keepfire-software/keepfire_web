import Link from "next/link";
import { TopicPage } from "@/components/topic-page";
import { pageMetadata } from "@/lib/metadata";

const path = "/hvac-estimate-follow-up";

export const metadata = pageMetadata({
  title: "How to Follow Up on Unsold HVAC Estimates | Keepfire",
  description:
    "A simple HVAC estimate follow-up process: when to call, what to say, when to stop, and how to make sure every open quote has an owner. Scripts included.",
  path,
});

export default function EstimateFollowUp() {
  return (
    <TopicPage
      path={path}
      heading="How to follow up on unsold HVAC estimates"
      lead="You already paid someone to drive out, look at the system, and write the estimate. Don't let another company walk away with the job because nobody called back. Here's a process a small office can actually keep up with."
      closing={{
        heading: "Show us how estimates leave your shop today.",
        copy: "We'll look at where they go quiet and whether Keepfire can help. If your current software already covers it, we'll tell you that.",
      }}
    >
      <h2>Start with the estimates you already have</h2>
      <p>
        Before you change anything, pull every open estimate from the last 60
        days. For each one, write down four things:
      </p>
      <ul>
        <li><strong>Who owns it.</strong> One name. &ldquo;The office&rdquo; doesn&apos;t count.</li>
        <li><strong>The last real contact.</strong> A conversation, not the day you emailed the PDF.</li>
        <li><strong>What the customer is waiting on.</strong> A spouse, financing, another quote, or you.</li>
        <li><strong>The next step and its date.</strong> If there isn&apos;t one, that&apos;s your call list.</li>
      </ul>
      <p>
        Start with no-heat and no-cooling jobs, then the biggest recent
        replacements. Those customers are likely to decide soonest or cost you
        the most to lose.
      </p>

      <h2>A follow-up schedule to start with</h2>
      <p>
        There&apos;s no magic number of calls. Use this as a starting point and
        adjust it to how your customers buy.
      </p>
      <ol>
        <li><strong>Before the tech leaves:</strong> agree on when you&apos;ll talk next. This makes every later call expected.</li>
        <li><strong>Next business day:</strong> call to make sure they got the estimate and answer questions.</li>
        <li><strong>Day 3 or 4:</strong> call again. Ask what they&apos;re comparing or waiting on.</li>
        <li><strong>About a week in:</strong> send a short text or email if they&apos;ve agreed to hear from you that way.</li>
        <li><strong>Around two weeks:</strong> make one last call and ask whether to close it out.</li>
      </ol>
      <p>
        If the customer gives you a date, throw out the schedule and use theirs.
        If their heat is out, don&apos;t wait until tomorrow.
      </p>

      <h2>HVAC estimate follow-up scripts</h2>
      <h3>The next-day call</h3>
      <blockquote>
        &ldquo;Hey Maria, it&apos;s Dan from [company]. Chris was out yesterday
        looking at your AC. I wanted to make sure the estimate came through and
        see what questions you had.&rdquo;
      </blockquote>
      <h3>When they&apos;re getting other quotes</h3>
      <blockquote>
        &ldquo;Makes sense. When you compare them, check that they cover the
        same equipment, the same warranty, and any duct or electrical work. Want
        me to go through what&apos;s in ours so you&apos;re comparing the same
        job?&rdquo;
      </blockquote>
      <h3>When they need to talk to someone</h3>
      <blockquote>
        &ldquo;Of course. When do you two expect to talk about it? I&apos;ll call
        Friday morning, and if either of you has questions I can answer them
        then.&rdquo;
      </blockquote>
      <h3>The last call</h3>
      <blockquote>
        &ldquo;I don&apos;t want to keep bugging you. Are you still thinking about
        this one, or should I close it out? Either answer&apos;s fine.&rdquo;
      </blockquote>

      <h2>Know when to stop, and write down why</h2>
      <p>
        Close the estimate when they say no, pick someone else, or don&apos;t
        respond to that last call. Record the reason: price, timing, went with a
        competitor, repaired instead, or never reached. After a couple of months
        you&apos;ll know whether you have a pricing problem or a follow-up
        problem.
      </p>

      <h2>Do you need estimate follow-up software?</h2>
      <p>
        Maybe not. If one person writes a handful of estimates a week, a
        spreadsheet and calendar reminders can work. If you already use field
        service software, check whether it has estimate follow-up you
        haven&apos;t turned on.
      </p>
      <p>
        It gets harder when techs write the estimates, the office makes the
        calls, and nobody can see what the other side did. That&apos;s the gap
        Keepfire is built for: one place showing which customers need attention,
        who&apos;s handling it, and what happens next.
      </p>
      <p>
        We scope estimate follow-up around how your shop sends estimates now, so
        what we can connect depends on your software. We&apos;ll confirm that in
        the free assessment, before you commit.{" "}
        <Link href="/#pricing">See pricing</Link>, or read how Keepfire handles{" "}
        <Link href="/hvac-missed-call-recovery">HVAC missed call recovery</Link>.
      </p>
    </TopicPage>
  );
}
