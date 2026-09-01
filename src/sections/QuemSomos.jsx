import { FiCheckCircle } from "react-icons/fi";
import Reveal from "../components/Reveal";
import "./QuemSomos.css";

const POINTS = [
  "Especialistas em landing pages e sites completos",
  "Foco absoluto em resultado e conversão para o seu negócio",
  "Processo transparente, com prazo e escopo definidos",
];

export default function QuemSomos() {
  return (
    <section className="section quem-somos" id="quem-somos">
      <div className="container quem-somos-grid">
        <Reveal as="div" className="quem-somos-media">
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80"
            alt="Equipe da HiveLab trabalhando em um projeto de tecnologia"
            loading="lazy"
          />
          <div className="quem-somos-media-badge">
            <strong>Foco</strong>
            <span>landing pages e sites completos</span>
          </div>
        </Reveal>

        <div className="quem-somos-copy">
          <Reveal as="div" className="eyebrow">Quem Somos</Reveal>
          <Reveal as="h2" delay={1} className="section-title">
            Especialistas em colocar negócios locais <span className="gradient-text">na internet</span>.
          </Reveal>
          <Reveal as="p" delay={2} className="section-subtitle" style={{ marginBottom: 28 }}>
            A HiveLab nasceu para resolver um problema real: negócios locais que perdem clientes
            todos os dias por não terem uma presença digital à altura da sua qualidade. Por isso
            fazemos só duas coisas — landing pages e sites completos — e fazemos bem feito.
          </Reveal>

          <ul className="quem-somos-points">
            {POINTS.map((point, i) => (
              <Reveal as="li" delay={i + 3} key={point}>
                <FiCheckCircle className="point-icon" />
                <span>{point}</span>
              </Reveal>
            ))}
          </ul>

          <Reveal as="a" delay={5} href="#servicos" className="btn btn-secondary">
            Conheça nossos serviços
          </Reveal>
        </div>
      </div>
    </section>
  );
}
