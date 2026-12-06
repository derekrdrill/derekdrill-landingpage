import { footerCopy } from "@/lib/constants/footer";
import { siteConfig } from "@/lib/constants/site";
import { footerStyles } from "@/lib/styles/footerStyles";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={footerStyles.root}>
      <div className={footerStyles.inner}>
        <p className={footerStyles.tagline}>{footerCopy.tagline}</p>
        <div className={footerStyles.meta}>
          <a
            href={footerCopy.sourceHref}
            target="_blank"
            rel="noopener noreferrer"
            className={footerStyles.link}
          >
            {footerCopy.sourceLabel}
          </a>
          <span>
            © {year} {siteConfig.name}
          </span>
        </div>
      </div>
    </footer>
  );
}
