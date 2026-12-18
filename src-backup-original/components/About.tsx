import { site } from "../config/site";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";
import { Spark } from "./icons";

export function About() {
  const { about } = site;

  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="shell">
        <Reveal>
          <SectionHeader
            index="01"
            kicker="About"
            title={
              <span id="about-title">
                {about.title} <em>{about.titleAccent}</em>
              </span>
            }
            note="The short version of a longer story."
          />
        </Reveal>

        <div className="about__grid">
          <Reveal className="about__copy" delay={80}>
            {about.paragraphs.map((paragraph, index) => (
              <p
                className={index === 0 ? "about__lead" : "about__body"}
                key={paragraph}
              >
                {paragraph}
              </p>
            ))}
            <p className="about__signature">
              Ali Tavousi <span aria-hidden="true">—</span> TAVOOS
            </p>
          </Reveal>

          <Reveal className="about__card-wrap" delay={180}>
            <aside className="about__card">
              <div className="about__card-head">
                <span>{about.cardLabel}</span>
                <Spark className="about__card-spark" />
              </div>
              <p className="about__card-text">{about.cardText}</p>
              <ul className="about__card-list">
                {about.cardItems.map((item) => (
                  <li key={item}>
                    <span className="about__card-dot" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <span className="about__card-index" aria-hidden="true">
                01
              </span>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
