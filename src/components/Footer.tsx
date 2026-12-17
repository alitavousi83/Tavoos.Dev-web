import { site } from "../config/site";
import { ArrowUp } from "./icons";

export function Footer() {
  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer__top">
          <p className="footer__statement">
            Let&apos;s make something <em>worth remembering.</em>
          </p>
          <a className="footer__top-link" href="#top">
            <span>Back to top</span>
            <span className="footer__top-icon" aria-hidden="true">
              <ArrowUp />
            </span>
          </a>
        </div>

        <div className="footer__word" aria-hidden="true">
          TAVOOS<span>.</span>
        </div>

        <div className="footer__bottom">
          <p>{site.footer.copyright}</p>
          <p className="footer__note">{site.footer.note}</p>
          <nav className="footer__links" aria-label="Social media">
            {site.socials.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {social.name}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
