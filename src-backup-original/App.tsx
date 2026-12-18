import { About } from "./components/About";
import { Focus } from "./components/Focus";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Nav } from "./components/Nav";
import { Socials } from "./components/Socials";
import { Ticker } from "./components/Ticker";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Ticker />
        <About />
        <Focus />
        <Socials />
      </main>
      <Footer />
    </>
  );
}
