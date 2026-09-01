import { FiCode, FiLayout, FiZap, FiCheckCircle, FiClock } from "react-icons/fi";
import { FaWhatsapp, FaInstagram, FaLinkedinIn } from "react-icons/fa";

export const NAV_LINKS = [
  { label: "Serviços", href: "#servicos" },
  { label: "Preços", href: "#precos" },
  { label: "Como Trabalhamos", href: "#como-trabalhamos" },
  { label: "FAQ", href: "#faq" },
];

export const SERVICES = [
  {
    icon: FiZap,
    title: "Landing Pages",
    description: "Páginas de alta conversão criadas para campanhas, lançamentos e captação de leads qualificados.",
    benefits: ["Foco total em conversão", "Integração com WhatsApp", "Pronta em poucos dias"],
  },
  {
    icon: FiLayout,
    title: "Sites Completos",
    description: "Sites institucionais rápidos, modernos e otimizados para transformar visitantes em clientes.",
    benefits: ["Design exclusivo e responsivo", "Várias páginas personalizadas", "Otimizado para o Google"],
  },
];

export const PROCESS_STEPS = [
  { title: "Conversa inicial", description: "Entendemos seu negócio, seus objetivos e o que a página precisa comunicar." },
  { title: "Proposta", description: "Enviamos escopo, prazo e investimento de forma clara, sem surpresas." },
  { title: "Criação", description: "Desenvolvemos o site com atualizações constantes para você acompanhar." },
  { title: "Publicação", description: "Colocamos tudo no ar com domínio, SSL e testes em celular e desktop." },
  { title: "Suporte", description: "Continuamos disponíveis para ajustes e evoluções após a entrega." },
];

export const FAQ = [
  { q: "Qual a diferença entre landing page e site completo?", a: "A landing page é uma única página focada em conversão, ideal para campanhas e captação de leads. O site completo tem várias páginas (institucional, serviços, contato, etc.) e constrói a presença digital completa da sua empresa." },
  { q: "Quanto tempo leva para ficar pronto?", a: "Landing pages costumam ser entregues em até 10 dias. Sites completos ficam prontos, em média, entre 15 e 30 dias, dependendo da complexidade e do volume de conteúdo." },
  { q: "O site é responsivo para celular?", a: "Sim. Todos os nossos projetos são 100% responsivos, com experiência otimizada para celular, tablet e desktop." },
  { q: "O site inclui otimização para o Google (SEO)?", a: "Sim, todos os projetos seguem boas práticas de SEO técnico, incluindo performance, estrutura de conteúdo e otimização on-page." },
  { q: "Vocês entregam com domínio e hospedagem configurados?", a: "Sim, auxiliamos em todo o processo, desde a compra do domínio até a configuração completa de hospedagem e certificado SSL." },
  { q: "Como funciona o pagamento?", a: "Os valores começam a partir do plano escolhido e são detalhados na proposta. Trabalhamos com entrada + parcelas, de acordo com o escopo do projeto." },
  { q: "Por que os preços são 'a partir de'?", a: "Porque o valor final depende do número de páginas, do conteúdo e das funcionalidades que você precisa. O plano define o ponto de partida e fechamos o valor exato na proposta." },
  { q: "Vocês fazem manutenção após a entrega?", a: "Sim, oferecemos suporte e manutenção contínua, incluindo atualizações, correções e ajustes no conteúdo." },
  { q: "É possível solicitar alterações depois de publicado?", a: "Sim. Cada plano já inclui revisões e, após a entrega, seguimos disponíveis para ajustes conforme a necessidade do seu negócio." },
  { q: "Como posso solicitar um orçamento?", a: "Basta clicar em qualquer botão 'Solicitar Orçamento' no site ou nos chamar no WhatsApp. Responderemos em até 24 horas." },
];

export const SOCIAL_LINKS = [
  { icon: FaWhatsapp, label: "WhatsApp", href: "https://wa.me/5534999193929" },
  { icon: FaInstagram, label: "Instagram", href: "https://instagram.com/hivelab" },
  { icon: FaLinkedinIn, label: "LinkedIn", href: "https://linkedin.com/company/hivelab" },
];

export { FiCheckCircle, FiClock, FiCode };
