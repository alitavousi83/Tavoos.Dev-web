import { site } from "../config/site";
import { ArrowUpRight, SocialGlyph, Spark } from "./icons";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

export function Socials() {
  return (
    <section className="section socials" id="connect" aria-labelledby="connect-title">
      <div className="shell">
        <Reveal>
          <SectionHeader
            index="03"
            kicker="Connect"
            title={
              <span id="connect-title">
                Find me <em>in the wild.</em>
              </span>
            }
            note="Three places, three different sides of the work."
          />
        </Reveal>

        <div className="socials__grid">
          {site.socials.map((social, index) => (
            <Reveal key={social.id} className="socials__cell" delay={index * 90}>
              <a
                className={`social-card social-card--${social.id}`}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="social-card__ghost" aria-hidden="true">
                  <SocialGlyph id={social.id} />
                </span>

                <span className="social-card__top">
                  <span className="social-card__index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="social-card__icon" aria-hidden="true">
                    <SocialGlyph id={social.id} />
                  </span>
                </span>

                <span className="social-card__body">
                  <span className="social-card__handle">{social.handle}</span>
                  <span className="social-card__name">{social.name}</span>
                  <span className="social-card__label">{social.label}</span>
                  <span className="social-card__description">{social.description}</span>
                </span>

                <span className="social-card__foot">
                  <span>
                    {social.cta}
                    <span className="sr-only"> — opens in a new tab</span>
                  </span>
                  <span className="social-card__cta">
                    <ArrowUpRight />
                  </span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal className="socials__note" delay={120}>
          <span className="socials__note-mark" aria-hidden="true">
            <Spark />
          </span>
          <p>No algorithm between us. Just the work.</p>
          <span className="socials__note-meta">03 platforms / one place</span>
        </Reveal>
      </div>
    </section>
  );
}
