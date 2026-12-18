import type { Metadata } from "next";
import Link from "next/link";
import PageHeroSky from "@/components/PageHeroSky";

export const metadata: Metadata = { title: "Legal — HuMun" };

// Plain-English disclaimer. Linked from the footer only, not the main nav.
// Not reviewed by a lawyer yet: have counsel check it before relying on it.
export default function Legal() {
  return (
    <>
      <header className="page-hero">
        <PageHeroSky variant="h" />
        <div className="wrap">
          <p className="eyebrow">Legal</p>
          <h1>The fine print, in plain English.</h1>
          <p className="lede">
            What this website is, what it isn&apos;t, and what to expect when you
            work with us.
          </p>
        </div>
      </header>

      <section className="section">
        <div className="wrap">
          <div className="prose legal">
            <p className="updated">Last updated: December 7, 2026</p>

            <h3>This website is marketing material</h3>
            <p>
              Everything on this website is provided for general marketing and
              informational purposes only. It describes what HuMun is designed to
              do; it is not a contract, a proposal, or a guarantee of any
              particular service, feature, or result. The specific terms of any
              engagement are set only by a written agreement signed by both
              parties.
            </p>

            <h3>Every business is different, and so is every result</h3>
            <p>
              Results vary. What you experience with HuMun depends on the
              complexity of your business and on many variables specific to you,
              including the quality, completeness, and history of your data; the
              tools, platforms, and integrations you use; your setup and
              configuration; your market, industry, and season; and the decisions
              you make with the information you receive. Timeframes such as
              &quot;five minutes to connect&quot; or &quot;a two-minute brief&quot; describe a
              typical experience, not a promise.
            </p>

            <h3>Examples are illustrations</h3>
            <p>
              Sample briefs, reports, figures, percentages, and scenarios shown on
              this site are illustrative examples created to show the format and
              style of our work. They are not real customer results and should not
              be read as a prediction of what you will see.
            </p>

            <h3>Insights, not professional advice</h3>
            <p>
              HuMun uses automated analysis and artificial intelligence to
              summarize data and suggest possible actions. Automated analysis can be
              incomplete or wrong, and data from third-party sources can be
              delayed, sampled, or inaccurate. Our reports are information to help
              you decide; they are not financial, investment, legal, tax,
              accounting, or other professional advice. You are responsible for
              reviewing the information and for the decisions you make with it.
            </p>

            <h3>No guarantees</h3>
            <p>
              To the fullest extent permitted by law, this website and its contents
              are provided &quot;as is,&quot; without warranties of any kind, express or
              implied, including any warranty of accuracy, completeness, fitness
              for a particular purpose, or specific business outcome such as
              increased revenue, traffic, or conversions.
            </p>

            <h3>Limitation of liability</h3>
            <p>
              To the fullest extent permitted by law, HuMun and its owners,
              employees, and partners are not liable for any direct, indirect,
              incidental, consequential, or special damages, including lost
              profits, lost revenue, or lost data, arising from your use of this
              website or your reliance on anything in it.
            </p>

            <h3>Third-party services</h3>
            <p>
              This site and our service may refer to or connect with third-party
              products such as analytics, advertising, e-commerce, and messaging
              platforms. We don&apos;t control those services and are not
              responsible for their availability, accuracy, or terms. Product names
              and trademarks belong to their respective owners, and mentioning them
              does not imply endorsement.
            </p>

            <h3>Changes</h3>
            <p>
              We may update this page and the rest of this website at any time
              without notice. The date at the top shows when this page last
              changed.
            </p>

            <h3>Questions</h3>
            <p>
              Reach us at{" "}
              <a href="mailto:info@humundata.com">info@humundata.com</a> or through
              the <Link href="/contact">contact page</Link>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
