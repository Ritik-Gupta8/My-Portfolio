import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "../data/content";

export function Socials() {
  return (
    <div className="socials">
      <a href={profile.socials.github} aria-label="GitHub" target="_blank" rel="noreferrer">
        <Github />
      </a>
      <a href={profile.socials.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer">
        <Linkedin />
      </a>
      <a href={`mailto:${profile.email}`} aria-label="Email Ritik">
        <Mail />
      </a>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="wrap foot">
      <span>© {new Date().getFullYear()} Ritik Gupta</span>
      <Socials />
      <a className="text-link" href="#top">
        Back to top <ArrowUp size={16} />
      </a>
    </footer>
  );
}
