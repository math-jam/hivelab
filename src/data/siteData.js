import {
  FiCode, FiLayout, FiServer, FiZap, FiCpu, FiMessageCircle,
  FiSearch, FiMapPin, FiBarChart2, FiLink, FiSmartphone, FiCompass,
  FiShield, FiTrendingUp, FiHeart, FiClock, FiCheckCircle, FiLayers,
} from "react-icons/fi";
import { FaWhatsapp, FaInstagram, FaLinkedinIn, FaTooth, FaGavel, FaUtensils, FaDumbbell, FaCarSide, FaHome, FaStethoscope } from "react-icons/fa";

export const NAV_LINKS = [
  { label: "Serviços", href: "#servicos" },
  { label: "Soluções", href: "#nichos" },
  { label: "Como Trabalhamos", href: "#como-trabalhamos" },
  { label: "Cases", href: "#cases" },
  { label: "Tecnologias", href: "#tecnologias" },
  { label: "FAQ", href: "#faq" },
];

export const STATS = [
  { value: 200, suffix: "+", label: "Projetos entregues" },
  { value: 98, suffix: "%", label: "Clientes satisfeitos" },
  { value: 24, suffix: "h", label: "Tempo médio de resposta" },
  { value: 10, suffix: "+", label: "Soluções disponíveis" },
];

export const SERVICES = [
  {
    icon: FiLayout,
    title: "Desenvolvimento de Sites",
    description: "Sites institucionais rápidos, modernos e otimizados para transformar visitantes em clientes.",
    benefits: ["Design exclusivo e responsivo", "Performance nota A no Google", "Otimizado para conversão"],
  },
  {
    icon: FiZap,
    title: "Landing Pages",
    description: "Páginas de alta conversão criadas para campanhas, lançamentos e captação de leads qualificados.",
    benefits: ["Foco total em conversão", "Testes A/B e copy persuasiva", "Integração com anúncios"],
  },
  {
    icon: FiServer,
    title: "Sistemas Web",
    description: "Plataformas e sistemas sob medida para organizar, escalar e controlar a operação do seu negócio.",
    benefits: ["Arquitetura escalável", "Painéis administrativos", "Acesso multiusuário e seguro"],
  },
  {
    icon: FiLink,
    title: "Automações",
    description: "Eliminamos tarefas repetitivas conectando suas ferramentas e automatizando processos internos.",
    benefits: ["Menos trabalho manual", "Processos sem falhas humanas", "Integração entre sistemas"],
  },
  {
    icon: FiCpu,
    title: "Inteligência Artificial",
    description: "Soluções de IA aplicadas ao seu negócio para atendimento, análise de dados e tomada de decisão.",
    benefits: ["Atendimento inteligente 24/7", "Análise preditiva de dados", "Personalização em escala"],
  },
  {
    icon: FiMessageCircle,
    title: "Chatbots",
    description: "Chatbots inteligentes que atendem, qualificam e vendem para seus clientes automaticamente.",
    benefits: ["Respostas instantâneas", "Qualificação automática de leads", "Disponível 24 horas por dia"],
  },
  {
    icon: FiSearch,
    title: "SEO Local",
    description: "Estratégias de SEO para colocar sua empresa nas primeiras posições do Google na sua região.",
    benefits: ["Mais tráfego orgânico", "Autoridade de domínio", "Resultados sustentáveis"],
  },
  {
    icon: FiMapPin,
    title: "Google Meu Negócio",
    description: "Otimização completa do seu perfil para aparecer no mapa e atrair clientes próximos a você.",
    benefits: ["Mais visibilidade local", "Mais avaliações positivas", "Mais ligações e visitas"],
  },
  {
    icon: FiBarChart2,
    title: "Dashboards",
    description: "Painéis visuais e inteligentes para acompanhar métricas e tomar decisões baseadas em dados.",
    benefits: ["Dados em tempo real", "Visualização clara e objetiva", "Decisões mais rápidas"],
  },
  {
    icon: FiLayers,
    title: "Integrações",
    description: "Conectamos suas ferramentas, sistemas e plataformas para um fluxo de trabalho unificado.",
    benefits: ["Ecossistema conectado", "Dados sincronizados", "Sem retrabalho manual"],
  },
  {
    icon: FiSmartphone,
    title: "WhatsApp Business",
    description: "Estruturamos seu atendimento no WhatsApp com automações, funis e respostas inteligentes.",
    benefits: ["Atendimento profissional", "Funis automatizados", "Mais conversões por chat"],
  },
  {
    icon: FiCompass,
    title: "Consultoria Tecnológica",
    description: "Diagnóstico completo e plano estratégico para digitalizar e escalar o seu negócio com segurança.",
    benefits: ["Diagnóstico especializado", "Plano de ação claro", "Suporte na execução"],
  },
];

export const NICHES = [
  {
    key: "clinicas",
    icon: FaStethoscope,
    title: "Clínicas Médicas",
    description: "Agendamento online, prontuário integrado e automação de confirmação de consultas.",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=900&q=80",
  },
  {
    key: "dentistas",
    icon: FaTooth,
    title: "Dentistas",
    description: "Sites que geram autoridade e sistemas que organizam agenda, pacientes e retornos.",
    image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=900&q=80",
  },
  {
    key: "advogados",
    icon: FaGavel,
    title: "Advogados",
    description: "Presença digital sólida com captação de leads qualificados e automação de atendimento inicial.",
    image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=900&q=80",
  },
  {
    key: "restaurantes",
    icon: FaUtensils,
    title: "Restaurantes",
    description: "Cardápio digital, pedidos automatizados e integração com delivery e WhatsApp.",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  },
  {
    key: "academias",
    icon: FaDumbbell,
    title: "Academias",
    description: "Sistemas de matrícula, gestão de alunos e automações de renovação e cobrança.",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=900&q=80",
  },
  {
    key: "oficinas",
    icon: FaCarSide,
    title: "Oficinas",
    description: "Orçamentos automáticos, controle de ordens de serviço e follow-up de clientes.",
    image: "https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=900&q=80",
  },
  {
    key: "imobiliarias",
    icon: FaHome,
    title: "Imobiliárias",
    description: "Portais de imóveis, automação de leads e integração com portais e WhatsApp.",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=900&q=80",
  },
];

export const PROCESS_STEPS = [
  { title: "Diagnóstico", description: "Entendemos seu negócio, seus processos e onde a tecnologia pode gerar mais resultado." },
  { title: "Planejamento", description: "Desenhamos a estratégia, o escopo e as tecnologias ideais para o seu objetivo." },
  { title: "Desenvolvimento", description: "Construímos a solução com metodologia ágil e atualizações constantes." },
  { title: "Implantação", description: "Colocamos tudo no ar com testes rigorosos e treinamento da sua equipe." },
  { title: "Suporte", description: "Acompanhamento contínuo, evolução e suporte técnico especializado." },
];

export const DIFFERENTIALS = [
  { icon: FiZap, title: "Desenvolvimento Rápido", description: "Metodologia ágil que entrega valor em semanas, não em meses." },
  { icon: FiCpu, title: "Tecnologia Moderna", description: "Utilizamos o que há de mais atual em desenvolvimento de software." },
  { icon: FiMessageCircle, title: "Inteligência Artificial", description: "IA aplicada de forma prática para gerar resultado real no seu negócio." },
  { icon: FiLink, title: "Automações", description: "Processos automatizados que economizam tempo e eliminam erros." },
  { icon: FiSearch, title: "SEO", description: "Estratégias comprovadas para ranquear seu negócio no Google." },
  { icon: FiTrendingUp, title: "Escalabilidade", description: "Soluções construídas para crescer junto com o seu negócio." },
  { icon: FiShield, title: "Segurança", description: "Boas práticas de segurança em cada camada do seu sistema." },
  { icon: FiHeart, title: "Suporte Dedicado", description: "Time disponível para te ajudar antes, durante e depois do projeto." },
];

export const CASES = [
  {
    company: "Clínica VitaSaúde",
    segment: "Clínica Médica",
    problem: "Agenda desorganizada e alto índice de faltas em consultas.",
    solution: "Sistema de agendamento online com confirmação automática via WhatsApp.",
    result: "Redução de 68% nas faltas e +40% de agendamentos mensais.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
  },
  {
    company: "Sorriso Odonto",
    segment: "Clínica Odontológica",
    problem: "Baixa visibilidade online e dependência de indicações.",
    solution: "Site institucional otimizado + SEO Local + Google Meu Negócio.",
    result: "+150% de novos pacientes vindos do Google em 6 meses.",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=900&q=80",
  },
  {
    company: "Almeida & Barros Advocacia",
    segment: "Escritório de Advocacia",
    problem: "Site desatualizado sem geração de leads qualificados.",
    solution: "Novo site institucional com landing pages por área do direito.",
    result: "+90 leads qualificados por mês via formulário e WhatsApp.",
    image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=900&q=80",
  },
  {
    company: "Sabor & Cia Restaurante",
    segment: "Restaurante",
    problem: "Pedidos manuais gerando erros e demora no atendimento.",
    solution: "Cardápio digital integrado a chatbot de pedidos no WhatsApp.",
    result: "Atendimento 3x mais rápido e ticket médio 22% maior.",
    image: "https://images.unsplash.com/photo-1541746972996-4e0b0f43e02a?auto=format&fit=crop&w=900&q=80",
  },
  {
    company: "PowerFit Academia",
    segment: "Academia",
    problem: "Alta taxa de cancelamento e falta de controle de matrículas.",
    solution: "Sistema de gestão de alunos com automação de cobrança e renovação.",
    result: "Redução de 35% na inadimplência e +25% de retenção.",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=900&q=80",
  },
  {
    company: "Prime Imóveis",
    segment: "Imobiliária",
    problem: "Leads perdidos por demora no primeiro contato.",
    solution: "Portal de imóveis com chatbot de qualificação automática 24h.",
    result: "Tempo de resposta caiu de horas para segundos, +60% conversão.",
    image: "https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?auto=format&fit=crop&w=900&q=80",
  },
];

export const TESTIMONIALS = [
  {
    name: "Dra. Marina Costa",
    role: "Diretora Clínica",
    company: "Clínica VitaSaúde",
    avatar: "https://i.pravatar.cc/150?img=47",
    text: "A HighLab reorganizou completamente nosso atendimento. A automação de confirmação de consultas sozinha já pagou o investimento no primeiro mês.",
  },
  {
    name: "Rafael Almeida",
    role: "Sócio-fundador",
    company: "Almeida & Barros Advocacia",
    avatar: "https://i.pravatar.cc/150?img=12",
    text: "Nunca recebemos tantos leads qualificados como depois do novo site. O time entendeu exatamente o que nosso escritório precisava.",
  },
  {
    name: "Camila Souza",
    role: "Proprietária",
    company: "Sabor & Cia Restaurante",
    avatar: "https://i.pravatar.cc/150?img=32",
    text: "O chatbot no WhatsApp mudou nosso dia a dia. Reduzimos erros de pedido e o atendimento ficou muito mais rápido e profissional.",
  },
  {
    name: "Bruno Ferreira",
    role: "Gerente Geral",
    company: "PowerFit Academia",
    avatar: "https://i.pravatar.cc/150?img=15",
    text: "O sistema de gestão de alunos trouxe uma visibilidade que nunca tivemos. Conseguimos reduzir a inadimplência de forma significativa.",
  },
  {
    name: "Juliana Prado",
    role: "Diretora Comercial",
    company: "Prime Imóveis",
    avatar: "https://i.pravatar.cc/150?img=45",
    text: "A equipe da HighLab entrega tecnologia de verdade, com estratégia por trás. Nosso tempo de resposta a leads caiu drasticamente.",
  },
  {
    name: "Dr. Eduardo Lima",
    role: "Cirurgião-Dentista",
    company: "Sorriso Odonto",
    avatar: "https://i.pravatar.cc/150?img=51",
    text: "Profissionalismo do início ao fim. O SEO local trouxe pacientes novos todos os meses, algo que nunca tínhamos conseguido antes.",
  },
];

export const TECHNOLOGIES = [
  "React", "Next.js", "Node.js", "Java", "Spring Boot", "AWS", "Docker",
  "PostgreSQL", "Supabase", "Firebase", "OpenAI", "n8n", "TypeScript", "Tailwind",
];

export const ATTENDANCE_FLOW = [
  { title: "Contato", description: "Você entra em contato pelo site ou WhatsApp." },
  { title: "Reunião", description: "Entendemos seu negócio e seus objetivos em detalhe." },
  { title: "Proposta", description: "Enviamos uma proposta clara, com escopo e investimento." },
  { title: "Desenvolvimento", description: "Construímos a solução com atualizações constantes." },
  { title: "Entrega", description: "Validamos tudo com você antes de colocar no ar." },
  { title: "Suporte", description: "Continuamos ao seu lado com suporte e evolução contínua." },
];

export const FAQ = [
  { q: "Quanto tempo leva para desenvolver um site?", a: "Em média, sites institucionais ficam prontos entre 15 e 30 dias, dependendo da complexidade e do volume de conteúdo. Landing pages costumam ser entregues em até 10 dias." },
  { q: "Vocês atendem empresas de qualquer segmento?", a: "Sim. Temos experiência especialmente com clínicas, dentistas, advogados, restaurantes, academias, oficinas e imobiliárias, mas atendemos qualquer negócio local que queira crescer com tecnologia." },
  { q: "O site é responsivo para celular?", a: "Todos os nossos projetos são 100% responsivos, com experiência otimizada para celular, tablet e desktop." },
  { q: "Vocês fazem manutenção após a entrega?", a: "Sim, oferecemos planos de suporte e manutenção contínua, incluindo atualizações, correções e evoluções do projeto." },
  { q: "Como funciona o pagamento?", a: "Trabalhamos normalmente com entrada + parcelas, podendo variar de acordo com o escopo do projeto. Detalhamos tudo na proposta." },
  { q: "Preciso ter conhecimento técnico para usar o sistema?", a: "Não. Desenvolvemos interfaces intuitivas e sempre oferecemos treinamento completo para você e sua equipe." },
  { q: "Vocês desenvolvem sistemas personalizados?", a: "Sim, desenvolvemos sistemas web sob medida de acordo com a necessidade específica do seu negócio." },
  { q: "O que é SEO Local e por que ele é importante?", a: "SEO Local é o conjunto de estratégias para fazer sua empresa aparecer nas buscas do Google na sua região, atraindo clientes próximos de você." },
  { q: "Vocês fazem integração com WhatsApp?", a: "Sim, estruturamos atendimento profissional no WhatsApp Business, incluindo automações e chatbots inteligentes." },
  { q: "Quais tecnologias vocês utilizam?", a: "Trabalhamos com tecnologias modernas como React, Next.js, Node.js, Java, AWS, PostgreSQL, OpenAI, entre outras, sempre escolhendo a melhor stack para cada projeto." },
  { q: "Como funciona a automação de processos?", a: "Mapeamos tarefas repetitivas do seu negócio e criamos fluxos automatizados que conectam suas ferramentas, economizando tempo e evitando erros." },
  { q: "Vocês criam chatbots com inteligência artificial?", a: "Sim, desenvolvemos chatbots com IA capazes de atender, qualificar leads e até realizar vendas de forma automática." },
  { q: "É possível integrar o sistema com outras plataformas?", a: "Sim, realizamos integrações com CRMs, ERPs, meios de pagamento, redes sociais e outras ferramentas que seu negócio já utiliza." },
  { q: "O site inclui otimização para o Google (SEO)?", a: "Sim, todos os projetos seguem boas práticas de SEO técnico, incluindo performance, estrutura de conteúdo e otimização on-page." },
  { q: "Vocês entregam o site com domínio e hospedagem configurados?", a: "Sim, auxiliamos em todo o processo, desde a compra do domínio até a configuração completa de hospedagem." },
  { q: "Como funciona a primeira reunião?", a: "É um bate-papo para entendermos seu negócio, seus objetivos e desafios, e para apresentarmos como podemos ajudar." },
  { q: "Vocês oferecem contrato de exclusividade?", a: "Não exigimos exclusividade. Nosso objetivo é entregar tanto valor que você queira continuar trabalhando com a gente." },
  { q: "É possível solicitar alterações após a entrega?", a: "Sim, oferecemos planos de suporte que incluem ajustes e evoluções contínuas conforme a necessidade do seu negócio." },
  { q: "Como vocês garantem a segurança dos dados?", a: "Seguimos boas práticas de segurança da informação, criptografia e conformidade com a LGPD em todos os projetos." },
  { q: "Como posso solicitar um orçamento?", a: "Basta clicar em qualquer botão 'Solicitar Orçamento' no site ou nos contatar diretamente pelo WhatsApp. Responderemos em até 24 horas." },
];

export const SOCIAL_LINKS = [
  { icon: FaWhatsapp, label: "WhatsApp", href: "https://wa.me/5511999990000" },
  { icon: FaInstagram, label: "Instagram", href: "https://instagram.com/highlabsolutions" },
  { icon: FaLinkedinIn, label: "LinkedIn", href: "https://linkedin.com/company/highlabsolutions" },
];

export { FiCheckCircle, FiClock, FiCode };
