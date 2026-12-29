import { skillGroups } from "../data/content";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  return (
    <section id="skills" className="bio-section">
      <SectionHeading eyebrow="Skills" title="My toolkit" />
      <dl>
        {skillGroups.map((group) => (
          <div key={group.title} className="skill-row">
            <dt>{group.title}</dt>
            <dd>{group.skills.join("  ·  ")}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
