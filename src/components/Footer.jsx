import { ArrowUp } from "lucide-react";

export default function Footer({ t }) {
  return (
    <footer className="footer" data-reveal>
      <span>{t.footer.left}</span>
      <span className="footer-mid">{t.footer.middle}</span>
      <a href="#top" className="footer-top">
        {t.footer.right}
        <ArrowUp size={12} aria-hidden="true" />
      </a>
    </footer>
  );
}
