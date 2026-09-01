import { FiArrowRight, FiPlay, FiTrendingUp, FiSmartphone, FiLayout, FiCheckCircle } from "react-icons/fi";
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
            Landing pages e sites que <span className="gradient-text">convertem</span> visitantes em clientes.
          </Reveal>

          <Reveal as="p" delay={2} className="hero-subtitle">
            A HiveLab é especializada em duas coisas: landing pages de alta conversão e
            sites completos para empresas locais. Design moderno, performance e foco em resultado.
          </Reveal>

          <Reveal as="div" delay={3} className="hero-actions">
            <a href="#cta-final" className="btn btn-primary">
              Solicitar Orçamento <FiArrowRight />
            </a>
            <a href="#precos" className="btn btn-secondary">
              <FiPlay /> Ver Preços
            </a>
          </Reveal>
        </div>

        <Reveal as="div" delay={2} className="hero-visual">
          <div className="hero-panel">
            <div className="hero-panel-glow" />
            <div className="hero-panel-header">
              <span className="dot dot-red" /><span className="dot dot-yellow" /><span className="dot dot-green" />
              <span className="hero-panel-title">painel · hivelab.app</span>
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
                  <span className="hero-metric-label"><FiTrendingUp size={13} /> Foco</span>
                  <span className="hero-metric-value">Conversão</span>
                </div>
                <div className="hero-metric">
                  <span className="hero-metric-label"><FiSmartphone size={13} /> Responsivo</span>
                  <span className="hero-metric-value">100%</span>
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
              <strong>Landing Page</strong>
              <span>Uma página feita para converter</span>
            </div>
          </div>

          <div className="floating-card floating-card-2">
            <FiLayout color="#a78bfa" />
            <div>
              <strong>Site Completo</strong>
              <span>Sua presença digital completa</span>
            </div>
          </div>

          <div className="floating-badge">Entrega rápida</div>
        </Reveal>
      </div>
    </section>
  );
}
