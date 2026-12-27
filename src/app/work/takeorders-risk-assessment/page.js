import Link from "next/link";
import Header from "../../../components/site/Header";
import Contact from "../../../components/site/Contact";
import { Matrix } from "../../../components/site/figures";
import { inPlace, LEVELS, levelOf, risks } from "../../../data/assessment";

const description =
  "A risk assessment of my own product, mapped to NIST CSF 2.0 and PIPEDA, with a risk register and the fixes made.";

export const metadata = {
  title: "TakeOrders risk assessment",
  description,
  alternates: { canonical: "https://anshrai.com/work/takeorders-risk-assessment" },
  openGraph: { title: "TakeOrders risk assessment", description, url: "/work/takeorders-risk-assessment" },
};

function Score({ value: [l, i] }) {
  const level = levelOf(l * i);
  return (
    <span className={`score mx-${level}`}>
      <b>{l * i}</b> {LEVELS[level]}
      <span className="sr"> (likelihood {l}, impact {i})</span>
    </span>
  );
}

export default function Assessment() {
  return (
    <>
      <Header />
      <main id="main" className="wrap paper">
        <Link className="back" href="/#risk-assessment">Back to case files</Link>
        <h1>TakeOrders risk assessment</h1>
        <p className="lead">
          TakeOrders answers restaurant phone calls and takes orders, so it handles names, phone numbers and
          payments. I reviewed it as if someone else had built it. This page covers eight risks I found and fixed.
        </p>
        <Matrix />

        <h2>Scope</h2>
        <div className="prose">
          <p>
            Included: the phone assistant, the database, the order screen, printing, billing, the admin area,
            deployment and the privacy policy. I reviewed the code, its change history and its tests.
          </p>
          <p>
            Not included: the internal security of the voice, database, hosting and payment providers. I did not
            open any customer data for this review.
          </p>
        </div>

        <h2>Method</h2>
        <div className="prose">
          <p>
            Each risk is scored by likelihood and impact, from 1 to 5, multiplied together. A score of 12 or more is
            high, 6 to 11 is medium, and 5 or less is low. I mapped each fix to the NIST Cybersecurity Framework 2.0
            and, where personal information is involved, to PIPEDA&apos;s fair information principles.
          </p>
        </div>

        <h2>Risk register</h2>
        <ol className="register">
          {risks.map((r) => (
            <li key={r.id}>
              <div className="reg-head">
                <h3><span className="reg-id">{r.id}</span>{r.short}</h3>
                <p className="reg-scores">
                  <span>Before</span> <Score value={r.before} /> <span>After</span> <Score value={r.after} />
                </p>
              </div>
              <dl>
                <div><dt>Risk</dt><dd>{r.risk}</dd></div>
                <div><dt>Fix</dt><dd>{r.fix}</dd></div>
                <div><dt>Evidence</dt><dd>{r.evidence}</dd></div>
                <div><dt>NIST CSF</dt><dd>{r.csf.join(", ")}</dd></div>
                <div><dt>PIPEDA</dt><dd>{r.pipeda.length ? r.pipeda.join(", ") : "No direct link"}</dd></div>
              </dl>
            </li>
          ))}
        </ol>

        <h2>Controls already in place</h2>
        <div className="scroll" tabIndex={0} role="region" aria-label="Controls already in place">
          <table className="controls">
            <thead><tr><th scope="col">Control</th><th scope="col">NIST CSF function</th><th scope="col">PIPEDA principle</th></tr></thead>
            <tbody>
              {inPlace.map((c) => (
                <tr key={c.control}><td>{c.control}</td><td>{c.csf}</td><td>{c.pipeda}</td></tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2>Evidence and limits</h2>
        <div className="prose">
          <p>
            On December 26, 2026, all 279 automated tests passed and a scan of the software packages used in
            production found no known vulnerabilities.
          </p>
          <p>
            This is a self-assessment, not an independent audit, and the ratings are my judgement. I publish a risk
            only after it is fixed.
          </p>
        </div>
      </main>
      <Contact />
    </>
  );
}
