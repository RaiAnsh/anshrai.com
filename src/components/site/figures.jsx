import Image from "next/image";
import { levelOf, risks } from "../../data/assessment";
import Tick from "./Tick";

const scale = [1, 2, 3, 4, 5];

function Grid({ when, title }) {
  return (
    <div className="mx">
      <p className="mx-title">{title}</p>
      <div className="mx-body">
        <span className="mx-y">Likelihood</span>
        <div className="mx-grid" aria-hidden="true">
          {[...scale].reverse().map((l) =>
            scale.map((i) => (
              <span key={`${l}-${i}`} className={`mx-cell mx-${levelOf(l * i)}`}>
                {risks.filter((r) => r[when][0] === l && r[when][1] === i).map((r) => (
                  <b key={r.id}>{r.id}</b>
                ))}
              </span>
            ))
          )}
        </div>
        <span className="mx-x">Impact</span>
      </div>
    </div>
  );
}

export function Matrix() {
  const high = (when) => risks.filter((r) => levelOf(r[when][0] * r[when][1]) === "high").length;
  return (
    <figure className="fig">
      <div className="mx-pair">
        <Grid when="before" title="Before the fixes" />
        <Grid when="after" title="After the fixes" />
      </div>
      <ul className="mx-key">
        <li><span className="mx-high" />High</li>
        <li><span className="mx-medium" />Medium</li>
        <li><span className="mx-low" />Low</li>
      </ul>
      <figcaption>
        Each number is one risk in the register. High risks went from {high("before")} to {high("after")}.
      </figcaption>
    </figure>
  );
}

const perms = [
  ["See their own truck's stock", true],
  ["Log materials on a job", true],
  ["Undo their own entry within 24 hours", true],
  ["See every truck", false],
  ["Restock or correct a count", false],
  ["Edit parts and prices", false],
  ["See job costs and full history", false],
];

function Mark({ on }) {
  return (
    <>
      {on ? <Tick className="tick-static" /> : <span className="no" aria-hidden="true" />}
      <span className="sr">{on ? "Yes" : "No"}</span>
    </>
  );
}

function Roles() {
  return (
    <figure className="fig">
      <table className="roles">
        <thead>
          <tr><th scope="col">Who can do what</th><th scope="col">Technician</th><th scope="col">Admin</th></tr>
        </thead>
        <tbody>
          {perms.map(([label, tech]) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              <td><Mark on={tech} /></td>
              <td><Mark on /></td>
            </tr>
          ))}
        </tbody>
      </table>
      <figcaption>Role rules from the prototype.</figcaption>
    </figure>
  );
}

export function Figure({ figure }) {
  if (figure.type === "matrix") return <Matrix />;
  if (figure.type === "roles") return <Roles />;
  return (
    <figure className={`fig fig-${figure.type}`}>
      <Image
        src={figure.src}
        width={figure.width}
        height={figure.height}
        alt={figure.alt}
        sizes={figure.type === "phone" ? "240px" : "(max-width: 900px) 92vw, 520px"}
      />
      <figcaption>{figure.caption}</figcaption>
    </figure>
  );
}
