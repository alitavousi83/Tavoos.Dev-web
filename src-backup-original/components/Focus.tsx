import { site } from "../config/site";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";
import { InterestIcon } from "./icons";

const tags = ["Intelligence", "Engineering", "Experience", "Ventures"];

export function Focus() {
  return (
    <section className="section focus" id="focus" aria-labelledby="focus-title">
      <div className="shell">
        <Reveal>
          <SectionHeader
            index="02"
            kicker="Focus"
            title={
              <span id="focus-title">
                What I&apos;m <em>built around.</em>
              </span>
            }
            note="Four threads that connect everything I do."
          />
        </Reveal>

        <div className="focus__list">
          {site.interests.map((interest, index) => (
            <Reveal key={interest.title} className="focus__item" delay={index * 60}>
              <article className="focus-row">
                <span className="focus-row__index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="focus-row__icon" aria-hidden="true">
                  <InterestIcon name={interest.icon} />
                </span>
                <div className="focus-row__content">
                  <h3>
                    {interest.title}
                  </h3>
                  <p>{interest.description}</p>
                </div>
                <span className="focus-row__tag">{tags[index]}</span>
                <span className="focus-row__tick" aria-hidden="true" />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
