"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { cases } from "../../data/cases";
import { Figure } from "./figures";
import Tick from "./Tick";

gsap.registerPlugin(useGSAP);

const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const running = new WeakMap();

function reset(file) {
  running.get(file)?.kill();
  running.delete(file);
  gsap.set(file.querySelectorAll(".sheet, .checks .tick-fill, .checks .tick-path"), { clearProps: "all" });
}

// Built paused, so the boxes are empty until play() is called.
function checkOff(file) {
  reset(file);
  const tl = gsap
    .timeline({ paused: true, defaults: { ease: "expo.out" }, onComplete: () => reset(file) })
    .fromTo(file.querySelector(".sheet"), { y: 28 }, { y: 0, duration: 0.5 })
    .fromTo(
      file.querySelectorAll(".checks .tick-fill"),
      { opacity: 0, scale: 0.7 },
      { opacity: 1, scale: 1, duration: 0.3, stagger: 0.16 },
      0.3
    )
    .fromTo(
      file.querySelectorAll(".checks .tick-path"),
      { strokeDashoffset: 1 },
      { strokeDashoffset: 0, duration: 0.4, stagger: 0.16 },
      0.36
    );
  running.set(file, tl);
  return tl;
}

export default function CaseFiles() {
  const root = useRef(null);

  const { contextSafe } = useGSAP(
    () => {
      const openFromHash = () => {
        const target = window.location.hash && root.current?.querySelector(window.location.hash);
        if (target) target.open = true;
      };
      openFromHash();
      window.addEventListener("hashchange", openFromHash);

      const first = root.current.querySelector("details[open]");
      let watcher;
      if (first && !calm()) {
        const tl = checkOff(first);
        watcher = new IntersectionObserver(
          ([entry]) => {
            if (!entry.isIntersecting) return;
            watcher.disconnect();
            tl.play();
          },
          { threshold: 0.3 }
        );
        watcher.observe(first.querySelector(".checks"));
      }
      return () => {
        watcher?.disconnect();
        window.removeEventListener("hashchange", openFromHash);
      };
    },
    { scope: root }
  );

  // Keyboard clicks report detail 0. Those open instantly, with every control already checked.
  const onClick = (e) => {
    e.currentTarget.parentElement.dataset.by = e.detail > 0 ? "pointer" : "key";
  };

  const onToggle = contextSafe((e) => {
    const file = e.currentTarget;
    if (!file.dataset.by) return;
    const byPointer = file.dataset.by === "pointer";
    delete file.dataset.by;
    if (file.open && byPointer && !calm()) checkOff(file).play();
    else reset(file);
  });

  return (
    <div className="drawer" ref={root}>
      {cases.map((c, i) => (
        <details key={c.id} id={c.id} className={`file file-${i % 3}`} open={i === 0} onToggle={onToggle}>
          <summary onClick={onClick}>
            <h3 className="file-tab">{c.title}</h3>
            <span className="file-face">
              <span className="file-line">{c.line}</span>
              <svg className="file-sign" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                <path d="M4 12h16" />
                <path className="file-sign-v" d="M12 4v16" />
              </svg>
            </span>
          </summary>
          <div className="file-in">
            <div className="sheet">
              <div className="sheet-main">
                <p className="sheet-role">{c.role}</p>
                <h4>Scope</h4>
                <p>{c.scope}</p>
                <h4>Risks and controls</h4>
                <ul className="checks">
                  {c.checks.map(([risk, control]) => (
                    <li key={risk}>
                      <Tick />
                      <span className="checks-control">{control}</span>
                      <span className="checks-risk">Risk: {risk[0].toLowerCase() + risk.slice(1)}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="sheet-side">
                <Figure figure={c.figure} />
                <h4>Evidence</h4>
                <p>{c.evidence}</p>
                <h4>Result</h4>
                <p>{c.result}</p>
                {c.link &&
                  (c.link.href.startsWith("/") ? (
                    <Link className="btn" href={c.link.href}>{c.link.label}</Link>
                  ) : (
                    <a className="btn" href={c.link.href} target="_blank" rel="noopener">{c.link.label}</a>
                  ))}
              </div>
            </div>
          </div>
        </details>
      ))}
    </div>
  );
}
