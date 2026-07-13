import Reveal from "../components/Reveal";
import { DIFFERENTIALS } from "../data/siteData";
import "./Diferenciais.css";

export default function Diferenciais() {
  return (
    <section className="section diferenciais">
      <div className="container">
        <Reveal as="div" className="section-head">
          <div className="eyebrow" style={{ marginInline: "auto" }}>Diferenciais</div>
          <h2 className="section-title">
            Por que escolher a <span className="gradient-text">HighLab Solutions</span>.
          </h2>
        </Reveal>

        <div className="differentials-grid">
          {DIFFERENTIALS.map((item, i) => (
            <Reveal as="div" delay={(i % 4) + 1} key={item.title} className="differential-card">
              <item.icon size={22} className="differential-icon" />
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
