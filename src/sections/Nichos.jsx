import { FiArrowUpRight } from "react-icons/fi";
import Reveal from "../components/Reveal";
import { NICHES } from "../data/siteData";
import "./Nichos.css";

export default function Nichos() {
  return (
    <section className="section" id="nichos">
      <div className="glow-orb niches-orb" />
      <div className="container">
        <Reveal as="div" className="section-head">
          <div className="eyebrow" style={{ marginInline: "auto" }}>Soluções por Nicho</div>
          <h2 className="section-title">
            Soluções pensadas para o <span className="gradient-text">seu segmento</span>.
          </h2>
          <p className="section-subtitle">
            Cada negócio tem particularidades. Por isso criamos soluções específicas para os
            desafios reais de cada área de atuação.
          </p>
        </Reveal>

        <div className="niches-grid">
          {NICHES.map((niche, i) => (
            <Reveal as="div" delay={(i % 4) + 1} key={niche.key} className="niche-card">
              <div className="niche-image">
                <img src={niche.image} alt={`Solução tecnológica para ${niche.title}`} loading="lazy" />
                <div className="niche-icon"><niche.icon size={18} /></div>
              </div>
              <div className="niche-body">
                <h3>{niche.title}</h3>
                <p>{niche.description}</p>
                <a href="#cta-final" className="niche-link">
                  Quero essa solução <FiArrowUpRight size={14} />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
