import type { CSSProperties } from "react";
import { site } from "../config/site";
import { ArrowDown, ArrowUpRight } from "./icons";
import { Portrait } from "./Portrait";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__stage" aria-hidden="true">
        <span className="hero__ring" />
        <span className="hero__mark hero__mark--a">+</span>
        <span className="hero__mark hero__mark--b">+</span>
      </div>

      <div className="shell hero__inner">
        <div className="hero__head">
          <p className="hero__eyebrow hero-rise" style={delay(60)}>
            <span className="hero__eyebrow-dot" aria-hidden="true" />
            <span>{site.role}</span>
            <span className="hero__eyebrow-slash" aria-hidden="true">
              /
            </span>
            <span>Portfolio 2026</span>
          </p>

          <h1 className="hero__name" id="hero-title">
            <span className="hero__name-clip">
              <span className="hero__name-word hero__name-word--outline" style={delay(120)}>
                ALI
              </span>
            </span>
            <span className="hero__name-clip">
              <span className="hero__name-word" style={delay(200)}>
                TAVOUSI
                <span className="hero__name-dot" aria-hidden="true" />
              </span>
            </span>
          </h1>
        </div>

        <div className="hero__visual hero-rise" style={delay(280)}>
          <Portrait />
        </div>

        <div className="hero__copy">
          <p className="hero__headline hero-rise" style={delay(340)}>
            <em>{site.headlineLead}</em> {site.headlineRest}
          </p>
          <p className="hero__description hero-rise" style={delay(420)}>
            {site.description}
          </p>

          <div className="hero__actions hero-rise" style={delay(500)}>
            <a className="button button--primary" href="#about">
              <span>Explore my world</span>
              <ArrowDown className="button__arrow" />
            </a>
            <a className="text-link" href="#connect">
              <span>Find me online</span>
              <ArrowUpRight className="text-link__arrow" />
            </a>
          </div>

          <p className="hero__status hero-rise" style={delay(580)}>
            <span className="status-dot" aria-hidden="true" />
            <span>{site.availability}</span>
            <span className="hero__status-sep" aria-hidden="true" />
            <span className="hero__status-meta">{site.meta}</span>
          </p>
        </div>
      </div>

      <div className="shell hero__foot">
        <a className="scroll-cue" href="#about">
          <span className="scroll-cue__track" aria-hidden="true">
            <span className="scroll-cue__dot" />
          </span>
          <span>Scroll to explore</span>
        </a>
        <p className="hero__caption">Independent technologist / Digital identity index</p>
      </div>
    </section>
  );
}
