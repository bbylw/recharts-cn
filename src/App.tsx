import { SiteHeader } from "./components/SiteHeader";
import { Adaptive } from "./sections/Adaptive";
import { Declarative } from "./sections/Declarative";
import { Gallery } from "./sections/Gallery";
import { Hero } from "./sections/Hero";
import { Interactions } from "./sections/Interactions";
import { SiteFooter } from "./sections/SiteFooter";
import { Start } from "./sections/Start";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#declarative">
        跳到正文
      </a>
      <SiteHeader />
      <main>
        <Hero />
        <Declarative />
        <Gallery />
        <Interactions />
        <Adaptive />
        <Start />
      </main>
      <SiteFooter />
    </>
  );
}
