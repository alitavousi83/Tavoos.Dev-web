import { useEffect, useRef, useState } from "react";
import { navLinks, site } from "../config/site";
import { ArrowUpRight, Spark } from "./icons";

export function Nav() {
  const [active, setActive] = useState("");
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const ids = ["about", "focus", "connect"];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => Boolean(node));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const value = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${value})`;
      }
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header className="nav">
      <div className="shell nav__inner">
        <a className="brand" href="#top" aria-label={`${site.brand} — back to top`}>
          <span className="brand__mark" aria-hidden="true">
            <Spark />
          </span>
          <span className="brand__word">{site.brand}</span>
          <span className="brand__reg" aria-hidden="true">
            ®
          </span>
        </a>

        <nav className="nav__links" aria-label="Sections">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`nav__link${active === link.href.slice(1) ? " is-active" : ""}`}
              aria-current={active === link.href.slice(1) ? "true" : undefined}
            >
              <span className="nav__link-index" aria-hidden="true">
                {link.index}
              </span>
              {link.label}
            </a>
          ))}
        </nav>

        <a className="nav__cta" href="#connect" aria-label="Connect">
          <span>Connect</span>
          <ArrowUpRight className="nav__cta-arrow" />
        </a>
      </div>
      <span ref={progressRef} className="nav__progress" aria-hidden="true" />
    </header>
  );
}
