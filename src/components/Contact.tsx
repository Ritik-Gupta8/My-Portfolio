import { useState, type FormEvent } from "react";
import { ArrowUpRight, Github, Linkedin, Mail, Phone } from "lucide-react";
import { profile } from "../data/content";
import { Resume } from "./Hero";
import SectionHeading from "./SectionHeading";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/manrppzy";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error("Form submission failed");
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="page wrap">
      <SectionHeading eyebrow="Contact" title="Let’s talk" page />
      <div className="contact-layout">
        <div>
          <p className="contact-intro">
            Have a role in mind or a project you’d like to build together? I’d love to hear about
            it.
          </p>
          <div className="contacts">
            <a href={`mailto:${profile.email}`}>
              <Mail />
              {profile.email}
            </a>
            <a href={`tel:${profile.phone.replace(/[^+\d]/g, "")}`}>
              <Phone />
              {profile.phone}
            </a>
            <a href={profile.socials.github} target="_blank" rel="noreferrer">
              <Github />
              GitHub <ArrowUpRight />
            </a>
            <a href={profile.socials.linkedin} target="_blank" rel="noreferrer">
              <Linkedin />
              LinkedIn <ArrowUpRight />
            </a>
          </div>
          <Resume />
        </div>
        <form
          onSubmit={handleSubmit}
          action={FORMSPREE_ENDPOINT}
          method="post"
          onInput={() => {
            if (status !== "sending") setStatus("idle");
          }}
        >
          <label>
            Your name
            <input name="name" autoComplete="name" required />
          </label>
          <label>
            Email address
            <input name="email" type="email" autoComplete="email" required />
          </label>
          <label>
            Subject <span>(optional)</span>
            <input name="subject" />
          </label>
          <label>
            Message
            <textarea name="message" rows={4} required />
          </label>
          <button className="action primary" disabled={status === "sending"} type="submit">
            {status === "sending" ? "Sending…" : "Send message"}
            <ArrowUpRight size={18} />
          </button>
          <p role="status">
            {status === "success" && "Thank you. Your message is on its way."}
            {status === "error" && (
              <>
                Your message couldn’t be sent. Try again or{" "}
                <a href={`mailto:${profile.email}`}>email me directly</a>.
              </>
            )}
          </p>
        </form>
      </div>
    </div>
  );
}
