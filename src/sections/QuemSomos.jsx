import { FiCheckCircle } from "react-icons/fi";
import Reveal from "../components/Reveal";
import "./QuemSomos.css";

const POINTS = [
  "Times multidisciplinares em tecnologia, design e estratégia",
  "Foco absoluto em resultado e conversão para o seu negócio",
  "Metodologia ágil com entregas contínuas e transparentes",
];

export default function QuemSomos() {
  return (
    <section className="section quem-somos" id="quem-somos">
      <div className="container quem-somos-grid">
        <Reveal as="div" className="quem-somos-media">
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80"
            alt="Equipe da HighLab Solutions trabalhando em um projeto de tecnologia"
            loading="lazy"
          />
          <div className="quem-somos-media-badge">
            <strong>+8 anos</strong>
            <span>de experiência em tecnologia</span>
          </div>
        </Reveal>

        <div className="quem-somos-copy">
          <Reveal as="div" className="eyebrow">Quem Somos</Reveal>
          <Reveal as="h2" delay={1} className="section-title">
            Especialistas em transformar negócios locais através da <span className="gradient-text">tecnologia</span>.
          </Reveal>
          <Reveal as="p" delay={2} className="section-subtitle" style={{ marginBottom: 28 }}>
            A HighLab Solutions nasceu para resolver um problema real: negócios locais que perdem clientes
            todos os dias por não terem tecnologia à altura da sua qualidade. Unimos design, engenharia e
            inteligência artificial para criar soluções que vendem, automatizam e escalam.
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
            Conheça nossas soluções
          </Reveal>
        </div>
      </div>
    </section>
  );
}
