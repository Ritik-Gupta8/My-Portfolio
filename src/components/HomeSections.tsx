import { ArrowUpRight, Aperture } from "lucide-react";
import { ProjectList } from "./Projects";
import SectionHeading from "./SectionHeading";
import { profile } from "../data/content";

export default function HomeSections() {
  return (
    <div className="below">
      <div className="wrap">
        <section id="selected">
          <div className="section-head">
            <SectionHeading eyebrow="Projects" title="Selected work" />
            <a href="/work/" className="text-link">
              All work <ArrowUpRight size={18} />
            </a>
          </div>
          <ProjectList selected />
        </section>
        <section className="home-split">
          <SectionHeading eyebrow="Engineering" title="What I work on" />
          <div>
            <p>
              Most days I move between React or Vue, Python APIs and SQL. I’m particularly
              interested in the parts of AI products people interact with directly, like voice input
              and feedback on a quiz.
            </p>
            <a className="text-link" href="/about/">
              My background & skills <ArrowUpRight size={18} />
            </a>
          </div>
        </section>
        <section className="home-split camera">
          <SectionHeading eyebrow="Photography" title="Off screen" />
          <div>
            <p>
              I like looking back at the little things I nearly missed. A beetle holding on to a
              petal in Delhi. An orange boat in the corner of a sunset in Guwahati.
            </p>
            <a className="text-link" href="/photography/">
              <Aperture size={17} /> Photography journal <ArrowUpRight size={18} />
            </a>
          </div>
        </section>
        <section className="signoff">
          <p className="kicker">Contact</p>
          <h2>
            <a href="/contact/">
              Let’s talk <ArrowUpRight />
            </a>
          </h2>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </section>
      </div>
    </div>
  );
}
