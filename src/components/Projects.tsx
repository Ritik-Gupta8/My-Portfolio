import { useRef, useState } from "react";
import { ArrowUpRight, ArrowRight, Github, X } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { projects, type Project } from "../data/projects";
import { builder } from "../data/credentials";
import { useSectionAnchor } from "../hooks/useSectionAnchor";
import { useSpotlight } from "../hooks/useSpotlight";

function Screenshot({ project }: { project: Project }) {
  if (!project.shot) return <p className="flow-preview">{project.preview}</p>;
  const src = "/work/" + project.shot;
  return (
    <img
      loading="lazy"
      decoding="async"
      width="1260"
      height={project.shot === "chaupal-night" ? 547 : 788}
      src={src + ".webp"}
      srcSet={src + "-small.webp 640w, " + src + ".webp 1260w"}
      sizes="(max-width: 740px) 88vw, (max-width: 1280px) 52vw, 720px"
      alt={project.preview}
    />
  );
}

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="project-links">
      <a className="text-link" href={project.repo} target="_blank" rel="noreferrer">
        <Github size={17} /> GitHub
      </a>
      {project.demo && (
        <a className="text-link" href={project.demo} target="_blank" rel="noreferrer">
          Live demo <ArrowUpRight size={17} />
        </a>
      )}
    </div>
  );
}

function BuilderStory() {
  return (
    <aside className="builder-story" aria-label="KrisiSar AI recognition">
      <div className="builder-badge">
        <img
          src={builder.thumbnail}
          alt="Google Gen AI APAC Builder 2026 Featured Builder badge"
          width="106"
          height="106"
          loading="lazy"
        />
      </div>
      <div>
        <h4>Google Gen AI APAC Builder 2026</h4>
        <p>
          I searched for my name on the Meet the Builders map and found KrisiSar AI listed under
          Kanpur. Google Cloud and Hack2skill featured the project and I earned the Featured Builder
          badge.
        </p>
        <div className="proof-links">
          <a className="text-link" href={builder.badge} target="_blank" rel="noreferrer">
            View badge <ArrowUpRight size={15} />
          </a>
          <a className="text-link" href={builder.map} target="_blank" rel="noreferrer">
            Meet the Builders <ArrowUpRight size={15} />
          </a>
          <a className="text-link" href={builder.post} target="_blank" rel="noreferrer">
            LinkedIn post <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </aside>
  );
}

function ProjectNotes({ project }: { project: Project }) {
  return (
    <>
      <p className="kicker">{project.category}</p>
      <h2 id="project-title">{project.title}</h2>
      {project.event && <p>{project.event}</p>}
      <Screenshot project={project} />
      <h3>The problem</h3>
      <p>{project.problem}</p>
      <h3>My contribution</h3>
      <p>{project.contribution}</p>
      <h3>Key features</h3>
      <ul>
        {project.features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>
      <h3>Technology</h3>
      <p>{project.tech.join(" · ")}</p>
      {project.id === "krisisar" && <BuilderStory />}
      <ProjectLinks project={project} />
    </>
  );
}

export function ProjectList({ selected = false }: { selected?: boolean }) {
  const [active, setActive] = useState<Project>();
  const dialog = useRef<HTMLDialogElement>(null);
  const onMove = useSpotlight();
  const groups = selected
    ? [{ id: "featured", title: "", items: projects.filter((project) => project.selected) }]
    : [
        {
          id: "hackathons",
          title: "2026 hackathons & challenges",
          items: projects.filter((project) => project.event),
        },
        {
          id: "independent",
          title: "Independent & academic work",
          items: projects.filter((project) => !project.event),
        },
      ];
  function show(project: Project) {
    setActive(project);
    dialog.current?.showModal();
    dialog.current?.scrollTo(0, 0);
  }
  return (
    <>
      {groups.map(({ id, title, items }) => (
        <div key={id} id={id} className="work-group">
          {title && (
            <div className="work-heading">
              <h2>{title}</h2>
              <span className="kicker">{items.length} projects</span>
            </div>
          )}
          <div className="project-list">
            {items.map((p, i) => (
              <article
                className={p.shot ? "project" : "project compact"}
                key={p.title}
                id={selected ? undefined : p.id}
              >
                {p.shot && (
                  <button
                    className={"preview art-" + p.shot}
                    aria-label={"Explore " + p.title}
                    aria-haspopup="dialog"
                    onPointerMove={onMove}
                    onClick={() => show(p)}
                  >
                    <Screenshot project={p} />
                  </button>
                )}
                <div className="project-copy">
                  <p className="kicker">
                    {String(i + 1).padStart(2, "0")} &nbsp; / &nbsp; {p.event ?? p.category}
                  </p>
                  <h3>{p.title}</h3>
                  <p>{p.description}</p>
                  <p className="technologies">{p.tech.slice(0, 4).join(" · ")}</p>
                  <div className="project-actions">
                    <button
                      className="text-link"
                      aria-label={"Project notes for " + p.title}
                      aria-haspopup="dialog"
                      onClick={() => show(p)}
                    >
                      Project notes <ArrowRight size={17} />
                    </button>
                    {!selected && <ProjectLinks project={p} />}
                  </div>
                </div>
                {!selected && p.id === "krisisar" && <BuilderStory />}
              </article>
            ))}
          </div>
        </div>
      ))}
      <dialog
        className="project-dialog"
        ref={dialog}
        aria-labelledby="project-title"
        onClose={() => setActive(undefined)}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="notes">
          <button
            className="icon-button"
            aria-label="Close project"
            onClick={() => dialog.current?.close()}
          >
            <X size={20} />
          </button>
          {active && <ProjectNotes project={active} />}
        </div>
      </dialog>
    </>
  );
}

export default function Projects() {
  useSectionAnchor();
  return (
    <div className="wrap page">
      <div className="work-intro">
        <SectionHeading eyebrow="Project index" title="Work" page />
        <nav className="page-index" aria-label="Work sections">
          <a href="#hackathons">2026 hackathons</a>
          <a href="#independent">Independent & academic</a>
        </nav>
      </div>
      <ProjectList />
      <a href="/contact/" className="action secondary">
        Get in touch <ArrowUpRight size={18} />
      </a>
    </div>
  );
}
