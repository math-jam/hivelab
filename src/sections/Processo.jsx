import { FiArrowRight } from "react-icons/fi";
import Reveal from "../components/Reveal";
import { ATTENDANCE_FLOW } from "../data/siteData";
import "./Processo.css";

export default function Processo() {
  return (
    <section className="section processo">
      <div className="container">
        <Reveal as="div" className="section-head">
          <div className="eyebrow" style={{ marginInline: "auto" }}>Processo de Atendimento</div>
          <h2 className="section-title">
            Do primeiro contato à <span className="gradient-text">entrega final</span>.
          </h2>
        </Reveal>

        <div className="flow-row">
          {ATTENDANCE_FLOW.map((step, i) => (
            <Reveal as="div" delay={(i % 6) + 1} key={step.title} className="flow-item-wrap">
              <div className="flow-item">
                <span className="flow-index">{i + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
              {i < ATTENDANCE_FLOW.length - 1 && (
                <FiArrowRight className="flow-arrow" size={20} />
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
