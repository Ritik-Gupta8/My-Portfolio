import { ArrowUpRight } from "lucide-react";
import { profile } from "../data/content";
import { useSectionAnchor } from "../hooks/useSectionAnchor";
import Credentials from "./Credentials";
import SectionHeading from "./SectionHeading";
import Timeline from "./Timeline";
import Skills from "./Skills";
import { Resume } from "./Hero";

export default function About() {
  useSectionAnchor();
  return (
    <div className="page wrap">
      <SectionHeading eyebrow={profile.location} title="About me" page />
      <section className="bio">
        <div>
          <h2>What happens after you click “Reserve”?</h2>
          <nav className="page-index" aria-label="About sections">
            <a href="#experience">Experience</a>
            <a href="#education">Education</a>
            <a href="#credentials">Credentials</a>
            <a href="#skills">Skills</a>
          </nav>
        </div>
        <div className="prose">
          <p>
            I’m Ritik, a full-stack developer from Kanpur. I studied mathematics and computer
            science here before joining the programming diploma at IIT Madras.
          </p>
          <p>
            One of my first web apps let drivers reserve a parking spot. That one button had quite a
            job. It had to check availability, update the lot for the next driver and start the
            clock for billing. Following that request through the whole system got me hooked on
            full-stack development.
          </p>
          <p>
            I still learn by returning to old projects. When I rebuilt Quiz Master with Gemini, my
            first question was how to generate new practice questions. The harder one was how to
            catch a bad question before a student saw it.
          </p>
          <p>
            These days I build web applications for clients and take part in hackathons. Away from
            the keyboard, I’m usually looking for a good photograph.
          </p>
          <div className="actions">
            <Resume />
            <a className="text-link" href="/work/">
              See my work <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </section>
      <Timeline />
      <Credentials />
      <Skills />
    </div>
  );
}
