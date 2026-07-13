import { FiArrowUpRight, FiCheck } from "react-icons/fi";
import Reveal from "../components/Reveal";
import { SERVICES } from "../data/siteData";
import "./Servicos.css";

export default function Servicos() {
  return (
    <section className="section" id="servicos">
      <div className="container">
        <Reveal as="div" className="section-head">
          <div className="eyebrow" style={{ marginInline: "auto" }}>Nossos Serviços</div>
          <h2 className="section-title">
            Soluções completas para o seu negócio <span className="gradient-text">vender mais</span>.
          </h2>
          <p className="section-subtitle">
            De sites institucionais a inteligência artificial: tudo o que sua empresa precisa para
            competir no mundo digital, em um só lugar.
          </p>
        </Reveal>

        <div className="services-grid">
          {SERVICES.map((service, i) => (
            <Reveal as="div" delay={(i % 3) + 1} key={service.title} className="service-card">
              <div className="service-icon">
                <service.icon size={22} />
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ul className="service-benefits">
                {service.benefits.map((b) => (
                  <li key={b}><FiCheck size={14} /> {b}</li>
                ))}
              </ul>
              <a href="#cta-final" className="service-link">
                Saber mais <FiArrowUpRight size={15} />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
