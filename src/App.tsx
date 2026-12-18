import { useEffect, useRef, type ReactNode } from "react";
import { navLinks, site } from "./config/site";

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.15 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function FeatherEye({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 260" fill="none" aria-hidden="true">
      <path d="M100 8 C150 70 168 130 100 252 C32 130 50 70 100 8 Z" stroke="currentColor" strokeWidth="1.5" opacity="0.5" />
      <path d="M100 42 C134 88 146 132 100 222 C54 132 66 88 100 42 Z" stroke="currentColor" strokeWidth="1.5" opacity="0.7" />
      <ellipse cx="100" cy="128" rx="30" ry="46" fill="currentColor" opacity="0.16" />
      <ellipse cx="100" cy="128" rx="17" ry="30" fill="currentColor" opacity="0.85" />
      <ellipse cx="100" cy="128" rx="7" ry="15" fill="#111111" />
    </svg>
  );
}

const socialIcons: Record<string, string> = {
  instagram:
    "M12 2.2c3.2 0 3.6 0 4.9.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.9.1-3.2 0-3.6 0-4.8-.1-3.3-.1-4.8-1.7-4.9-4.9-.1-1.3-.1-1.6-.1-4.8s0-3.6.1-4.8C2.4 4 4 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2ZM12 0C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.2 4.4 2.6 6.8 7 7 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.2-4.4-2.6-6.8-7-7C15.7 0 15.3 0 12 0Zm0 5.9A6.1 6.1 0 1 0 18.1 12 6.1 6.1 0 0 0 12 5.9Zm0 10.1A4 4 0 1 1 16 12a4 4 0 0 1-4 4Zm6.4-11.8a1.4 1.4 0 1 0 1.4 1.4 1.4 1.4 0 0 0-1.4-1.4Z",
  youtube:
    "M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8ZM9.6 15.6V8.4L15.8 12Z",
  telegram:
    "M11.9 2a10 10 0 1 0 10 10 10 10 0 0 0-10-10Zm4.9 6.9-1.6 7.7c-.1.5-.4.7-.9.4l-2.5-1.8-1.2 1.2c-.1.1-.3.3-.5.3l.2-2.6 4.7-4.2c.2-.2 0-.3-.3-.1l-5.8 3.7-2.5-.8c-.5-.2-.5-.5.1-.8l9.8-3.8c.5-.2.9.1.7.8Z",
  github:
    "M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.2-3.1-.1-.3-.5-1.6.1-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0c2.4-1.5 3.4-1.2 3.4-1.2.6 1.6.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.1 0 4.7-2.8 5.7-5.5 6 .4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3Z",
};

const focusIcons: Record<string, ReactNode> = {
  ai: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.2 2.2M16.2 16.2l2.2 2.2M18.4 5.6l-2.2 2.2M7.8 16.2l-2.2 2.2" />
      <circle cx="12" cy="12" r="3.2" />
    </svg>
  ),
  code: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16" />
    </svg>
  ),
  design: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 3a15 15 0 0 1 0 18M3.5 9h17M3.5 15h17" />
    </svg>
  ),
  product: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M12 3 21 8v8l-9 5-9-5V8Z" />
      <path d="m3 8 9 5 9-5M12 13v8" />
    </svg>
  ),
};

export default function App() {
  useReveal();
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (glowRef.current) {
        glowRef.current.style.transform = `translate(${e.clientX - 320}px, ${e.clientY - 320}px)`;
      }
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">پرش به محتوا</a>
      <div className="cursor-glow" ref={glowRef} aria-hidden="true" />
      <div className="bg" aria-hidden="true">
        <div className="bg__aurora bg__aurora--a" />
        <div className="bg__aurora bg__aurora--b" />
        <div className="bg__grid" />
      </div>

      <header className="nav">
        <a className="nav__brand" href="#top" aria-label="TAVOOS">
          <FeatherEye className="nav__feather" />
          <span dir="ltr">TAVOOS<em>.dev</em></span>
        </a>
        <nav className="nav__links" aria-label="ناوبری اصلی">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
        </nav>
        <a className="nav__cta" href="#connect">
          <span className="pulse-dot" aria-hidden="true" />
          {site.availability}
        </a>
      </header>

      <main id="main">
        <section className="hero" id="top">
          <div className="hero__ghost" dir="ltr" aria-hidden="true">TAVOOS</div>
          <div className="hero__inner shell">
            <div className="hero__copy">
              <p className="hero__eyebrow reveal">
                <span className="pulse-dot" aria-hidden="true" />
                سلام! من {site.name}‌ام 👋
              </p>
              <h1 className="hero__title reveal">
                ایده‌ها رو به
                <span className="hero__title-accent"> تجربه‌های واقعی </span>
                تبدیل می‌کنم.
              </h1>
              <p className="hero__role reveal">{site.role}</p>
              <p className="hero__desc reveal">{site.description}</p>
              <div className="hero__actions reveal">
                <a className="btn btn--primary" href="#connect">بیا وصل بشیم ←</a>
                <a className="btn btn--ghost" href="#about">بیشتر دربارهٔ من</a>
              </div>
              <ul className="hero__chips reveal" aria-label="حوزه‌های کاری">
                <li>هوش مصنوعی</li>
                <li>توسعهٔ وب</li>
                <li>طراحی محصول</li>
                <li>مدیریت محصول</li>
              </ul>
            </div>
            <div className="hero__visual reveal">
              <FeatherEye className="hero__feather" />
              <figure className="portrait">
                <img src={site.portrait} alt={site.portraitAlt} />
                <figcaption>
                  <span dir="ltr">{site.nameEn}</span>
                  <span className="portrait__tag" dir="ltr">@tavoos.dev</span>
                </figcaption>
              </figure>
              <div className="hero__badge hero__badge--a">🦚 طاووس</div>
              <div className="hero__badge hero__badge--b" dir="ltr">AI × Product × Code</div>
            </div>
          </div>
        </section>

        <div className="ticker" aria-hidden="true">
          <div className="ticker__track">
            {[0, 1].map((n) => (
              <div className="ticker__group" key={n}>
                {["هوش مصنوعی", "ساخت محصول", "توسعهٔ وب", "طراحی تجربه", "یادگیری مداوم", "اشتراک‌گذاری مسیر"].map((w) => (
                  <span key={w}>{w}<i>✦</i></span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <section className="section shell" id="about">
          <div className="section__head reveal">
            <span className="section__index" dir="ltr">01</span>
            <h2>یه کم <em>دربارهٔ من</em></h2>
          </div>
          <div className="about">
            <div className="about__text reveal">
              {site.about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <p className="about__sign">— علی طاووسی، سازندهٔ Tavoos.Dev</p>
            </div>
            <aside className="about__card reveal">
              <FeatherEye className="about__feather" />
              <p className="about__card-label">{site.about.cardLabel}</p>
              <p className="about__card-text">{site.about.cardText}</p>
              <ul>
                {site.about.cardItems.map((item) => (
                  <li key={item}><span aria-hidden="true">✦</span>{item}</li>
                ))}
              </ul>
            </aside>
          </div>
        </section>

        <section className="section shell" id="focus">
          <div className="section__head reveal">
            <span className="section__index" dir="ltr">02</span>
            <h2>تمرکزم <em>اینجاست</em></h2>
          </div>
          <div className="focus">
            {site.interests.map((item, i) => (
              <article className="focus-card reveal" key={item.title} style={{ transitionDelay: `${i * 80}ms` }}>
                <div className="focus-card__icon">{focusIcons[item.icon]}</div>
                <span className="focus-card__num" dir="ltr">0{i + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section shell" id="connect">
          <div className="section__head reveal">
            <span className="section__index" dir="ltr">03</span>
            <h2>بیا <em>وصل بشیم</em></h2>
          </div>
          <p className="connect__lead reveal">
            هر پلتفرم یه تکه از مسیرمه؛ جایی رو انتخاب کن که بیشتر باهاش حال می‌کنی.
          </p>
          <div className="socials">
            {site.socials.map((s, i) => (
              <a
                className="social-card reveal"
                key={s.id}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{ transitionDelay: `${i * 80}ms` }}
                aria-label={`${s.name} — ${s.handle}`}
              >
                <div className="social-card__top">
                  <span className="social-card__icon">
                    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d={socialIcons[s.id]} />
                    </svg>
                  </span>
                  <span className="social-card__arrow" aria-hidden="true">↖</span>
                </div>
                <p className="social-card__label">{s.label}</p>
                <h3>{s.name}</h3>
                <p className="social-card__handle" dir="ltr">{s.handle}</p>
                <p className="social-card__desc">{s.description}</p>
                <span className="social-card__cta">{s.cta} ←</span>
              </a>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="shell">
          <p className="footer__statement reveal">
            یه ایده داری؟ <em>بیا بسازیمش.</em>
          </p>
          <div className="footer__word" dir="ltr" aria-hidden="true">
            TAVOOS<span>.</span>
          </div>
          <div className="footer__bottom">
            <span dir="ltr">TAVOOS © 2026</span>
            <span>ساخته‌شده با کنجکاوی 🦚</span>
            <a href="#top">برگشت به بالا ↑</a>
          </div>
        </div>
      </footer>
    </>
  );
}
