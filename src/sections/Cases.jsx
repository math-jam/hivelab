import { FiTarget, FiTool, FiTrendingUp } from "react-icons/fi";
import Reveal from "../components/Reveal";
import { CASES } from "../data/siteData";
import "./Cases.css";

export default function Cases() {
  return (
    <section className="section" id="cases">
      <div className="container">
        <Reveal as="div" className="section-head">
          <div className="eyebrow" style={{ marginInline: "auto" }}>Cases de Sucesso</div>
          <h2 className="section-title">
            Resultados reais em negócios <span className="gradient-text">reais</span>.
          </h2>
          <p className="section-subtitle">
            Conheça como transformamos desafios em resultados concretos para nossos clientes.
          </p>
        </Reveal>

        <div className="cases-grid">
          {CASES.map((c, i) => (
            <Reveal as="div" delay={(i % 3) + 1} key={c.company} className="case-card">
              <div className="case-image">
                <img src={c.image} alt={`Case de sucesso: ${c.company}`} loading="lazy" />
                <span className="case-segment">{c.segment}</span>
              </div>
              <div className="case-body">
                <h3>{c.company}</h3>
                <div className="case-row">
                  <FiTarget size={15} />
                  <p><strong>Problema:</strong> {c.problem}</p>
                </div>
                <div className="case-row">
                  <FiTool size={15} />
                  <p><strong>Solução:</strong> {c.solution}</p>
                </div>
                <div className="case-row case-result">
                  <FiTrendingUp size={15} />
                  <p><strong>Resultado:</strong> {c.result}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
