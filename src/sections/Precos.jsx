import { useState } from "react";
import { FiCheck, FiArrowRight, FiZap, FiLayout, FiStar } from "react-icons/fi";
import Reveal from "../components/Reveal";
import "./Precos.css";

const PLANS = [
  {
    id: "landing",
    icon: FiZap,
    name: "Landing Page",
    tagline: "Converta visitantes em clientes",
    price: "499",
    priceNote: "pagamento único",
    color: "cyan",
    features: [
      "Design exclusivo e responsivo",
      "Foco total em conversão",
      "Integração com WhatsApp",
      "Formulário de captura de leads",
      "SEO técnico básico",
      "Entrega em até 10 dias",
      "1 revisão incluída",
    ],
    cta: "Quero minha Landing Page",
    highlight: false,
  },
  {
    id: "site",
    icon: FiLayout,
    name: "Site Profissional",
    tagline: "Presença digital completa",
    price: "997",
    priceNote: "pagamento único",
    color: "purple",
    badge: "Mais popular",
    features: [
      "Tudo do plano Landing Page",
      "Até 8 páginas personalizadas",
      "Blog integrado",
      "Painel de gerenciamento",
      "SEO avançado on-page",
      "Performance nota A no Google",
      "Certificado SSL + hospedagem",
      "Entrega em até 25 dias",
      "3 revisões incluídas",
    ],
    cta: "Quero meu Site",
    highlight: true,
  },
  {
    id: "premium",
    icon: FiStar,
    name: "Site Premium",
    tagline: "Solução sob medida para escalar",
    price: null,
    priceNote: "sob demanda",
    color: "gold",
    features: [
      "Tudo do plano Site Profissional",
      "Sistema web personalizado",
      "Integrações com APIs externas",
      "Automações e chatbots",
      "Inteligência Artificial integrada",
      "Painel administrativo avançado",
      "Múltiplos usuários e permissões",
      "Suporte dedicado por 3 meses",
      "Escopo definido juntos",
    ],
    cta: "Solicitar Proposta",
    highlight: false,
  },
];

export default function Precos() {
  const [hovered, setHovered] = useState(null);

  return (
    <section className="section" id="precos">
      <div className="container">
        <Reveal as="div" className="section-head">
          <div className="eyebrow" style={{ marginInline: "auto" }}>Investimento</div>
          <h2 className="section-title">
            Planos claros, sem <span className="gradient-text">surpresas</span>.
          </h2>
          <p className="section-subtitle">
            Escolha o plano ideal para o seu momento. Do primeiro site ao sistema completo, temos a solução certa para o seu negócio crescer.
          </p>
        </Reveal>

        <div className="pricing-grid">
          {PLANS.map((plan) => {
            const Icon = plan.icon;
            const isHovered = hovered === plan.id;
            return (
              <Reveal
                as="div"
                key={plan.id}
                className={`pricing-card pricing-card--${plan.color}${plan.highlight ? " pricing-card--highlight" : ""}`}
                onMouseEnter={() => setHovered(plan.id)}
                onMouseLeave={() => setHovered(null)}
              >
                {plan.badge && (
                  <div className="pricing-badge">{plan.badge}</div>
                )}

                <div className={`pricing-icon pricing-icon--${plan.color}`}>
                  <Icon size={22} />
                </div>

                <div className="pricing-name">{plan.name}</div>
                <div className="pricing-tagline">{plan.tagline}</div>

                <div className="pricing-price-wrap">
                  {plan.price ? (
                    <>
                      <span className="pricing-currency">R$</span>
                      <span className="pricing-price">{plan.price}</span>
                    </>
                  ) : (
                    <span className="pricing-price pricing-price--custom">Sob consulta</span>
                  )}
                  <span className="pricing-period">{plan.priceNote}</span>
                </div>

                <ul className="pricing-features">
                  {plan.features.map((f) => (
                    <li key={f}>
                      <FiCheck size={14} />
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href="https://wa.me/5534999193929"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`pricing-cta pricing-cta--${plan.color}${plan.highlight ? " pricing-cta--solid" : ""}`}
                >
                  {plan.cta}
                  <FiArrowRight size={16} className={`pricing-arrow${isHovered ? " pricing-arrow--active" : ""}`} />
                </a>
              </Reveal>
            );
          })}
        </div>

        <Reveal as="p" className="pricing-disclaimer">
          Todos os planos incluem domínio configurado, certificado SSL e suporte pós-entrega.
          Parcelamento disponível. <a href="https://wa.me/5534999193929" target="_blank" rel="noopener noreferrer">Fale com a gente</a> para saber mais.
        </Reveal>
      </div>
    </section>
  );
}
