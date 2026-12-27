import { site } from "../../data/profile";

export default function Contact() {
  return (
    <footer id="contact" className="contact">
      <div className="wrap contact-in">
        <div>
          <h2>Hiring for compliance or IT projects?</h2>
          <p>
            I&apos;d like to hear about junior and intern roles in GRC, IT risk, IT audit or IT project
            coordination. Email is the best way to reach me.
          </p>
          <div className="actions">
            <a className="btn btn-light" href={`mailto:${site.email}`}>Email me</a>
            <a className="btn btn-line" href={site.resume} download>Download resume</a>
          </div>
        </div>
        <ul className="contact-links">
          <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
          <li><a href={site.linkedin} target="_blank" rel="noopener">LinkedIn</a></li>
          <li><a href={site.github} target="_blank" rel="noopener">GitHub</a></li>
          <li className="contact-small">
            I also run a small web studio, <a href="https://arwebsolutions.ca" target="_blank" rel="noopener">arweb</a>.
          </li>
        </ul>
      </div>
    </footer>
  );
}
