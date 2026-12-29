import { education, experience } from "../data/content";
import SectionHeading from "./SectionHeading";

const chapters = [
  {
    id: "experience",
    eyebrow: "From intern to independent developer",
    title: "Experience",
    entries: experience,
  },
  { id: "education", eyebrow: "Kanpur & IIT Madras", title: "Education", entries: education },
];

export default function Timeline() {
  return (
    <div id="journey">
      {chapters.map(({ id, eyebrow, title, entries }) => (
        <section key={id} id={id} className="bio-section">
          <SectionHeading eyebrow={eyebrow} title={title} />
          <ol>
            {entries.map((item) => (
              <li className="timeline-row" key={item.title}>
                <p className="kicker">{item.period}</p>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.org}</p>
                  <p className="timeline-detail">{item.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}
