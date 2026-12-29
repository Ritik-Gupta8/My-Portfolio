import { ArrowDown, ArrowUpRight, Download, Orbit } from "lucide-react";
import { profile } from "../data/content";
import { Socials } from "./Footer";

export function Resume() {
  return (
    <a className="action secondary" href={profile.resumeUrl} download="Ritik-Gupta-Resume.pdf">
      Résumé <Download size={17} />
    </a>
  );
}

export default function Hero({ explore }: { explore: () => void }) {
  return (
    <section className="hero shell" aria-labelledby="name">
      <div className="intro">
        <p className="availability">
          <span /> Open to work
        </p>
        <h1 id="name">
          {profile.name}
          <span>.</span>
        </h1>
        <p className="role">{profile.role}</p>
        <p className="summary">{profile.summary}</p>
        <div className="actions">
          <a className="action primary" href="/work/">
            View work <ArrowUpRight size={19} />
          </a>
          <Resume />
        </div>
      </div>
      <div className="horizon">
        <Socials />
        <a href="#selected" className="scroll-cue">
          <ArrowDown size={16} /> Scroll to explore
        </a>
        <button onClick={explore} className="memory-link" aria-haspopup="dialog">
          <Orbit size={19} /> Memory of Motion
        </button>
      </div>
    </section>
  );
}
