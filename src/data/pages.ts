export const site = "https://ritikgupta8.in";
export const pages = {
  home: {
    label: "Home",
    path: "/",
    title: "Ritik Gupta | Full-Stack & AI Developer",
    description:
      "I’m Ritik Gupta, a full-stack and AI developer in Kanpur, India. Explore my web applications, applied AI projects and photography journal.",
  },
  work: {
    label: "Work",
    path: "/work/",
    title: "Work | Ritik Gupta",
    description:
      "Explore my 2026 hackathon projects, including KrisiSar AI, Chaupal.AI and AcuityFlow AI, with project notes, GitHub repositories and demos.",
  },
  about: {
    label: "About",
    path: "/about/",
    title: "About | Ritik Gupta",
    description:
      "From mathematics and computer science to IIT Madras, my internship at Jyesta and freelance full-stack development. Explore my experience and cloud credentials.",
  },
  photography: {
    label: "Photography",
    path: "/photography/",
    title: "Photography journal | Ritik Gupta",
    description:
      "Explore my photographs of the Kedarnath trail, a waterfall in Assam, flowers in Delhi and a riverside sunset in Guwahati. Each frame has a short story.",
  },
  contact: {
    label: "Contact",
    path: "/contact/",
    title: "Contact | Ritik Gupta",
    description:
      "Get in touch with Ritik Gupta about full-stack development, applied AI and collaborations. Find my email, social profiles and résumé.",
  },
};

export type Page = keyof typeof pages;
export function pageAt(path: string) {
  return (Object.keys(pages) as Page[]).find(
    (key) => pages[key].path === path.replace(/(\/index\.html|\/)?$/, "/"),
  );
}
