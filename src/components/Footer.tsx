import { useI18n } from '../i18n';
import './Footer.css';

export default function Footer() {
  const { t } = useI18n();

  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <p className="site-footer__copy">{t.footer.builtWith(new Date().getFullYear())}</p>
        <a href="#top" className="site-footer__top">
          {t.footer.backToTop}
        </a>
      </div>
    </footer>
  );
}