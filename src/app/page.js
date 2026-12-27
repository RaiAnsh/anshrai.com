import Image from "next/image";
import Header from "../components/site/Header";
import Contact from "../components/site/Contact";
import CaseFiles from "../components/site/CaseFiles";
import { coursework, jobs, site, skills } from "../data/profile";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <section className="wrap hero">
          <div className="hero-copy">
            <h1>I build systems, then I check them.</h1>
            <p className="lead">
              I&apos;m Ansh Rai, a Computer Science student in Toronto. I plan and build real systems, and I
              know how to control and document them. I&apos;m looking for junior and intern roles in:
            </p>
            <ul className="goals">
              <li><strong>Cybersecurity compliance</strong> GRC, IT risk, IT audit and policy</li>
              <li><strong>IT project coordination</strong> Project coordinator, IT PM and IT operations roles, ideally on security projects</li>
            </ul>
            <div className="actions">
              <a className="btn" href={site.resume} download>Download resume</a>
              <a className="btn btn-quiet" href={`mailto:${site.email}`}>Email me</a>
            </div>
          </div>
          <div className="me">
            <p className="me-tab">Ansh Rai</p>
            <div className="me-sheet">
              <Image src="/work/ansh-rai.webp" width={960} height={992} alt="Ansh Rai" priority sizes="(max-width: 900px) 92vw, 420px" />
              <dl>
                <div><dt>School</dt><dd>Toronto Metropolitan University, Computer Science</dd></div>
                <div><dt>Graduating</dt><dd>April 2028</dd></div>
                <div><dt>Certification</dt><dd>Security+ in progress</dd></div>
                <div><dt>Now</dt><dd>IT Operations Intern, Alpha Healthcare</dd></div>
              </dl>
            </div>
          </div>
        </section>

        <section id="work" className="wrap block">
          <div className="block-head">
            <h2>Case files</h2>
            <p>My projects, written up the way a reviewer would want them. Open one to see what could go wrong and what I put in place.</p>
          </div>
          <CaseFiles />
        </section>

        <section id="experience" className="wrap block">
          <h2>Experience</h2>
          <div className="jobs">
            {jobs.map((j) => (
              <article className="job" key={j.org}>
                <header>
                  <h3>{j.href ? <a href={j.href} target="_blank" rel="noopener">{j.org}</a> : j.org}</h3>
                  <p className="job-role">{j.role}</p>
                  <p>{j.dates}</p>
                  <p>{j.place}</p>
                </header>
                <div className="job-body">
                  <p className="job-lead">{j.lead}</p>
                  {j.groups.map((g, i) => (
                    <div key={g.title ?? i}>
                      {g.title && <h4>{g.title}</h4>}
                      <ul className="bullets">{g.items.map((t) => <li key={t}>{t}</li>)}</ul>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="wrap block">
          <h2>Skills and study</h2>
          <div className="skills">
            {skills.map((s) => (
              <div key={s.title}>
                <h3>{s.title}</h3>
                <ul>{s.items.map((t) => <li key={t}>{t}</li>)}</ul>
              </div>
            ))}
          </div>
          <div className="study">
            <div className="cert">
              <div className="cert-top">
                <h3>CompTIA Security+</h3>
                <p className="cert-status">
                  <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
                    <circle cx="10" cy="10" r="8" /><path d="M10 2a8 8 0 0 1 0 16z" />
                  </svg>
                  In progress
                </p>
              </div>
              <p>Studying for exam SY0-801. I expect to write it in March 2027.</p>
            </div>
            <div className="school">
              <h3>Toronto Metropolitan University</h3>
              <p>Bachelor of Science in Computer Science, with a concentration in Software Engineering. Expected April 2028.</p>
              <p>Coursework: {coursework.join(", ")}.</p>
            </div>
          </div>
        </section>

        <section id="about" className="wrap block about">
          <h2>About</h2>
          <div className="prose">
            <p>
              I run my own product and my own studio, so when something breaks, it is mine to find, fix and explain.
            </p>
            <p>
              Once, a TakeOrders demo call that should have stopped at three minutes ran for four and a half. I had
              given the voice provider a limit and it was not enforced. So I built my own check, tested it, and
              recorded what changed and why.
            </p>
            <p>
              That second half of the job, asking what could go wrong and leaving proof that it was handled, is the
              work I want to do next.
            </p>
          </div>
        </section>
      </main>
      <Contact />
    </>
  );
}
