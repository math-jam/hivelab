import Reveal from "../components/Reveal";
import { TECHNOLOGIES } from "../data/siteData";
import "./Tecnologias.css";

export default function Tecnologias() {
  const loop = [...TECHNOLOGIES, ...TECHNOLOGIES];

  return (
    <section className="section tecnologias" id="tecnologias">
      <div className="container">
        <Reveal as="div" className="section-head">
          <div className="eyebrow" style={{ marginInline: "auto" }}>Tecnologias</div>
          <h2 className="section-title">
            Construído com o que há de <span className="gradient-text">mais moderno</span>.
          </h2>
          <p className="section-subtitle">
            Escolhemos a stack certa para cada projeto, priorizando performance, segurança e escalabilidade.
          </p>
        </Reveal>
      </div>

      <div className="tech-marquee-wrap">
        <div className="tech-marquee">
          {loop.map((tech, i) => (
            <span className="tech-pill" key={`${tech}-${i}`}>{tech}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
