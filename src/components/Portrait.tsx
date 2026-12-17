import { site } from "../config/site";

export function Portrait() {
  return (
    <figure className="portrait">
      <div className="portrait__frame">
        <div className="portrait__image">
          <img
            src={site.portrait}
            alt={site.portraitAlt}
            width={1200}
            height={1500}
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </div>
        <span className="portrait__label">PORTRAIT / 01</span>
        <span className="portrait__brand" aria-hidden="true">
          TAVOOS<span>®</span>
        </span>
        <span className="portrait__corner portrait__corner--tl" aria-hidden="true" />
        <span className="portrait__corner portrait__corner--br" aria-hidden="true" />
      </div>
      <figcaption className="portrait__caption">
        <span>{site.nameUpper} — 2026</span>
        <span>FIG. 01</span>
      </figcaption>
    </figure>
  );
}
