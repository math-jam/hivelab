import { FiArrowRight, FiPlay, FiTrendingUp, FiCpu, FiCheckCircle } from "react-icons/fi";
import Reveal from "../components/Reveal";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="bg-noise-grid" />
      <div className="glow-orb hero-orb-1" />
      <div className="glow-orb hero-orb-2" />

      <div className="container hero-inner">
        <div className="hero-copy">
          <Reveal as="div" className="eyebrow">Tecnologia para negócios locais</Reveal>

          <Reveal as="h1" delay={1} className="hero-title">
            Tecnologia que <span className="gradient-text">impulsiona</span> o crescimento do seu negócio.
          </Reveal>

          <Reveal as="p" delay={2} className="hero-subtitle">
            A HighLab Solutions cria sites, sistemas, automações e inteligência artificial
            para que empresas locais vendam mais, otimizem processos e se destaquem da concorrência.
          </Reveal>

          <Reveal as="div" delay={3} className="hero-actions">
            <a href="#cta-final" className="btn btn-primary">
              Solicitar Orçamento <FiArrowRight />
            </a>
            <a href="#servicos" className="btn btn-secondary">
              <FiPlay /> Ver Soluções
            </a>
          </Reveal>

          <Reveal as="div" delay={4} className="hero-trust">
            <div className="hero-trust-avatars">
              <img src="https://i.pravatar.cc/64?img=47" alt="Cliente satisfeito HighLab" />
              <img src="https://i.pravatar.cc/64?img=12" alt="Cliente satisfeito HighLab" />
              <img src="https://i.pravatar.cc/64?img=32" alt="Cliente satisfeito HighLab" />
              <img src="https://i.pravatar.cc/64?img=15" alt="Cliente satisfeito HighLab" />
            </div>
            <span>+200 negócios já confiam na HighLab</span>
          </Reveal>
        </div>

        <Reveal as="div" delay={2} className="hero-visual">
          <div className="hero-panel">
            <div className="hero-panel-glow" />
            <div className="hero-panel-header">
              <span className="dot dot-red" /><span className="dot dot-yellow" /><span className="dot dot-green" />
              <span className="hero-panel-title">painel · highlab.app</span>
            </div>

            <div className="hero-panel-body">
              <div className="hero-chart">
                <svg viewBox="0 0 320 120" className="hero-chart-svg" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.5" />
                      <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path d="M0,90 C30,80 45,40 75,50 C110,62 130,20 160,30 C190,40 210,10 240,18 C270,26 290,5 320,10 L320,120 L0,120 Z" fill="url(#chartFill)" />
                  <path d="M0,90 C30,80 45,40 75,50 C110,62 130,20 160,30 C190,40 210,10 240,18 C270,26 290,5 320,10" fill="none" stroke="#a78bfa" strokeWidth="2.5" />
                </svg>
              </div>

              <div className="hero-metric-row">
                <div className="hero-metric">
                  <span className="hero-metric-label"><FiTrendingUp size={13} /> Conversão</span>
                  <span className="hero-metric-value">+64%</span>
                </div>
                <div className="hero-metric">
                  <span className="hero-metric-label"><FiCpu size={13} /> Automação IA</span>
                  <span className="hero-metric-value">Ativa</span>
                </div>
              </div>

              <div className="hero-bars">
                {[40, 65, 50, 80, 60, 95, 70].map((h, i) => (
                  <span key={i} style={{ height: `${h}%` }} />
                ))}
              </div>
            </div>
          </div>

          <div className="floating-card floating-card-1">
            <FiCheckCircle color="#22d3ee" />
            <div>
              <strong>Automação ativa</strong>
              <span>Confirmações enviadas via WhatsApp</span>
            </div>
          </div>

          <div className="floating-card floating-card-2">
            <FiCpu color="#a78bfa" />
            <div>
              <strong>IA em operação</strong>
              <span>Atendimento 24h respondendo leads</span>
            </div>
          </div>

          <div className="floating-badge">98% satisfação</div>
        </Reveal>
      </div>
    </section>
  );
}
