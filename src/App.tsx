import { lazy, Suspense, useRef } from "react";
import Background, { type SkyControls } from "./components/Background";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import { usePage } from "./hooks/usePage";

const HomeSections = lazy(() => import("./components/HomeSections"));
const Work = lazy(() => import("./components/Projects"));
const About = lazy(() => import("./components/About"));
const Photography = lazy(() => import("./components/Photography"));
const Contact = lazy(() => import("./components/Contact"));
const routes = { work: Work, about: About, photography: Photography, contact: Contact };

export default function App() {
  const page = usePage();
  const sky = useRef<SkyControls>(null);
  const meter = useRef<(() => number) | null>(null);
  const Content = page === "home" ? HomeSections : routes[page];
  return (
    <div id="top" className={"site " + page}>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <Background ref={sky} page={page} meter={meter} />
      <Navbar page={page} meter={meter} />
      <main key={page} tabIndex={-1} id="main">
        {page === "home" && <Hero explore={() => sky.current?.open()} />}
        <Suspense
          fallback={
            <p role="status" className="loading wrap">
              Loading…
            </p>
          }
        >
          <Content />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
