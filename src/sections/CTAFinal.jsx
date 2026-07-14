import { FiArrowRight } from "react-icons/fi";
import Reveal from "../components/Reveal";
import "./CTAFinal.css";

export default function CTAFinal() {
  return (
    <section className="cta-final" id="cta-final">
      <div className="glow-orb cta-orb-1" />
      <div className="glow-orb cta-orb-2" />
      <div className="container cta-final-inner">
        <Reveal as="div" className="eyebrow" style={{ marginInline: "auto" }}>Vamos começar?</Reveal>
        <Reveal as="h2" delay={1} className="cta-final-title">
          Sua concorrência já está se tornando <span className="gradient-text">digital</span>.
          <br />E o seu negócio?
        </Reveal>
        <Reveal as="p" delay={2} className="cta-final-subtitle">
          Fale agora com nossos especialistas e descubra como a tecnologia pode transformar
          o seu negócio em poucas semanas. Sem compromisso, sem enrolação.
        </Reveal>
        <Reveal as="div" delay={3} className="cta-final-actions">
          <a href="https://wa.me/5534999193929" target="_blank" rel="noreferrer" className="btn btn-primary btn-lg">
            Solicitar Orçamento <FiArrowRight />
          </a>
        </Reveal>
        <Reveal as="p" delay={4} className="cta-final-note">
          Resposta em até 24 horas · Sem custo para o diagnóstico inicial
        </Reveal>
      </div>
    </section>
  );
}
