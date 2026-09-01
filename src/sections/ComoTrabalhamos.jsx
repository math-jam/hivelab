import Reveal from "../components/Reveal";
import { PROCESS_STEPS } from "../data/siteData";
import "./ComoTrabalhamos.css";

export default function ComoTrabalhamos() {
  return (
    <section className="section" id="como-trabalhamos">
      <div className="container">
        <Reveal as="div" className="section-head">
          <div className="eyebrow" style={{ marginInline: "auto" }}>Como Trabalhamos</div>
          <h2 className="section-title">
            Um processo <span className="gradient-text">claro e eficiente</span> do início ao fim.
          </h2>
          <p className="section-subtitle">
            Sem surpresas. Você acompanha cada etapa do seu site com transparência total.
          </p>
        </Reveal>

        <div className="timeline">
          {PROCESS_STEPS.map((step, i) => (
            <Reveal as="div" delay={(i % 5) + 1} key={step.title} className="timeline-step">
              <div className="timeline-marker">
                <span className="timeline-number">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
