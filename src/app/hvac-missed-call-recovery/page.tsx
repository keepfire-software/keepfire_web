import Link from "next/link";
import { TopicPage } from "@/components/topic-page";
import { pageMetadata } from "@/lib/metadata";

const path = "/hvac-missed-call-recovery";

export const metadata = pageMetadata({
  title: "HVAC Missed Call Recovery Software | Keepfire",
  description:
    "Turn missed HVAC calls into callbacks somebody owns. See how missed call recovery works, what a missed call costs your shop, and how Keepfire fits your phones.",
  path,
});

export default function MissedCallRecovery() {
  return (
    <TopicPage
      path={path}
      heading="Missed call recovery for HVAC companies"
      lead="It's the first hot week of the year. Your office is on one line, two more are ringing, and the homeowner who gives up is already calling the next company. Keepfire turns that missed call into a callback your team can see, own, and finish."
      closing={{
        heading: "Find out what your missed calls are turning into.",
        copy: "We'll walk through what happens today when nobody picks up. If Keepfire doesn't make sense for your shop, we'll tell you.",
      }}
    >
      <h2>Why missed calls stay missed</h2>
      <p>
        Most shops already have a record of the call. It&apos;s in the phone
        system, a voicemail box, or somebody&apos;s cell. What&apos;s missing is
        a person whose job it is to call back, and a way for everyone else to
        know it happened.
      </p>
      <ul>
        <li>Two people see the missed call and each assumes the other has it.</li>
        <li>The caller didn&apos;t leave a voicemail, so nobody treats it as a lead.</li>
        <li>Someone tries once, gets no answer, and there&apos;s no second try.</li>
        <li>An after-hours call is buried by the time the office opens.</li>
      </ul>

      <h2>How Keepfire handles a missed call</h2>
      <ol>
        <li>
          <strong>The call gets caught.</strong> Your team keeps answering the
          way they do now. Busy or unanswered calls can forward to Keepfire, or
          we can use a tracking number or a compatible phone provider.
        </li>
        <li>
          <strong>It becomes a callback with a deadline.</strong> The missed
          call shows up in a shared queue with the caller&apos;s number when
          it&apos;s available, who&apos;s responsible, and when it&apos;s due.
        </li>
        <li>
          <strong>Someone claims it and calls.</strong> The rest of the team can
          see it&apos;s being handled, so the customer doesn&apos;t get three
          calls or none.
        </li>
        <li>
          <strong>The result gets recorded.</strong> No answer? It stays open for
          another try. Customer needs to talk to their spouse? Set the next
          follow-up before you move on.
        </li>
      </ol>

      <h2>Missed-call text-back or a real callback?</h2>
      <p>
        A lot of missed call tools send the homeowner an automatic text.
        That&apos;s quick, and it can be a good fit if someone is always watching
        the replies. But a text still leaves you with the same question:
        who&apos;s following up?
      </p>
      <p>
        Keepfire works on that second part. It doesn&apos;t automatically text
        your callers or put a bot on the phone. It makes sure your own people
        know who needs a call and whether they got one.
      </p>

      <h2>What are missed calls costing your shop?</h2>
      <p>
        Skip the industry averages and use your own numbers. Pull last
        month&apos;s call log and work through this:
      </p>
      <ol>
        <li>Count the missed calls from new or existing customers. Leave out spam and vendors.</li>
        <li>Cross off everyone your team reached afterward.</li>
        <li>Multiply what&apos;s left by the share of answered calls you normally book.</li>
        <li>Multiply that by your average ticket, then by your gross margin.</li>
      </ol>
      <p>
        For example, 20 callers you never reached × 40% booked × a $400 ticket ×
        50% margin is $1,600 in gross profit. Those are made-up numbers to show
        the math. Yours might be much lower, and if they are, you may not need
        us.
      </p>

      <h2>Will it work with our phones?</h2>
      <p>
        Usually. You keep your number and your carrier. We check what your phone
        provider supports before changing anything, then set it up and train
        your team. Pricing starts at $500 a month from go-live, with phone and
        messaging usage billed separately at cost.{" "}
        <Link href="/#pricing">See full pricing and the 30-day refund</Link>.
      </p>
      <p>
        Calls are only half of it. If quotes are going quiet too, read{" "}
        <Link href="/hvac-estimate-follow-up">
          how to follow up on unsold HVAC estimates
        </Link>
        .
      </p>
    </TopicPage>
  );
}
