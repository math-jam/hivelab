import { FiStar } from "react-icons/fi";
import Reveal from "../components/Reveal";
import { TESTIMONIALS } from "../data/siteData";
import "./Depoimentos.css";

export default function Depoimentos() {
  return (
    <section className="section depoimentos">
      <div className="container">
        <Reveal as="div" className="section-head">
          <div className="eyebrow" style={{ marginInline: "auto" }}>Depoimentos</div>
          <h2 className="section-title">
            Quem trabalha com a gente, <span className="gradient-text">recomenda</span>.
          </h2>
        </Reveal>

        <div className="testimonials-grid">
          {TESTIMONIALS.map((t, i) => (
            <Reveal as="div" delay={(i % 3) + 1} key={t.name} className="testimonial-card">
              <div className="testimonial-stars">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <FiStar key={idx} size={14} fill="#facc15" color="#facc15" />
                ))}
              </div>
              <p className="testimonial-text">“{t.text}”</p>
              <div className="testimonial-author">
                <img src={t.avatar} alt={`Foto de ${t.name}`} loading="lazy" />
                <div>
                  <strong>{t.name}</strong>
                  <span>{t.role} · {t.company}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
