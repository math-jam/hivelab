import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { NAV_LINKS, SOCIAL_LINKS } from "../data/siteData";
import "./Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#top" className="logo">
              <span className="logo-mark">HL</span>
              <span className="logo-text">HighLab<span className="gradient-text"> Solutions</span></span>
            </a>
            <p className="footer-tagline">Tecnologia que impulsiona negócios locais.</p>
            <div className="footer-social">
              {SOCIAL_LINKS.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="social-icon">
                  <s.icon size={17} />
                </a>
              ))}
            </div>
          </div>

          <div className="footer-col">
            <h4>Navegação</h4>
            <ul>
              {NAV_LINKS.map((l) => (
                <li key={l.href}><a href={l.href}>{l.label}</a></li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contato</h4>
            <ul>
              <li className="footer-contact-item"><FiPhone size={15} /> +55 (11) 99999-0000</li>
              <li className="footer-contact-item"><FiMail size={15} /> contato@highlabsolutions.com.br</li>
              <li className="footer-contact-item"><FiMapPin size={15} /> Av. Paulista, 1000 — São Paulo, SP</li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Legal</h4>
            <ul>
              <li><a href="#privacidade">Política de Privacidade</a></li>
              <li><a href="#lgpd">LGPD</a></li>
              <li><a href="#termos">Termos de Uso</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-map">
          <iframe
            title="Mapa de localização da HighLab Solutions"
            src="https://www.google.com/maps?q=Avenida%20Paulista%2C%20S%C3%A3o%20Paulo&output=embed"
            width="100%"
            height="220"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <div className="footer-bottom">
          <p>© {year} HighLab Solutions. Todos os direitos reservados.</p>
          <p>CNPJ 00.000.000/0001-00</p>
        </div>
      </div>
    </footer>
  );
}
