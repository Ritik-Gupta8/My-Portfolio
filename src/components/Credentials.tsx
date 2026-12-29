import { ArrowUpRight } from "lucide-react";
import { builder, credentials } from "../data/credentials";
import SectionHeading from "./SectionHeading";

function CredentialList() {
  return (
    <ul className="credentials">
      {credentials.map(({ title, issuer, date, id, href, label, certificate }) => (
        <li key={title}>
          <p className="credential-date">{date}</p>
          <div>
            <h3>{title}</h3>
            <p>{issuer}</p>
            {id && <p className="credential-id">ID {id}</p>}
          </div>
          <div className="credential-links">
            <a
              className="text-link"
              href={href}
              aria-label={label + " · " + title}
              target="_blank"
              rel="noreferrer"
            >
              {label} <ArrowUpRight size={16} />
            </a>
            {certificate && (
              <a
                className="text-link"
                href={certificate}
                aria-label={"View certificate · " + title}
                target="_blank"
                rel="noreferrer"
              >
                View certificate <ArrowUpRight size={16} />
              </a>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function Credentials() {
  return (
    <section id="credentials" className="bio-section">
      <SectionHeading eyebrow="Cloud, AI & hackathons" title="Credentials" />
      <div className="builder-feature">
        <img
          src={builder.thumbnail}
          alt="Google Gen AI APAC Builder 2026 badge"
          width="120"
          height="120"
          loading="lazy"
        />
        <div>
          <h3>Featured Builder · Google Gen AI APAC Builder 2026</h3>
          <p>
            I built KrisiSar AI during Google’s Gen AI Academy. Later, Google Cloud and Hack2skill
            featured it on the Meet the Builders map alongside projects from across Asia Pacific.
          </p>
          <div className="proof-links">
            <a className="text-link" href="/work/#krisisar">
              Explore KrisiSar AI <ArrowUpRight size={16} />
            </a>
            <a className="text-link" href={builder.map} target="_blank" rel="noreferrer">
              Meet the Builders <ArrowUpRight size={16} />
            </a>
            <a className="text-link" href={builder.badge} target="_blank" rel="noreferrer">
              View badge <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </div>
      <CredentialList />
    </section>
  );
}
