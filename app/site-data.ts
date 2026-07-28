export const services = [
  {
    number: "01",
    title: "Assessoria Aduaneira",
    image: "/images/assessoria.webp",
    alt: "Profissional analisando documentos de comércio exterior",
    description:
      "Segurança técnica para conduzir cada etapa regulatória da sua operação de importação ou exportação.",
    items: [
      "Desembaraço de importação e exportação",
      "Classificação fiscal de mercadorias",
      "Habilitação junto aos órgãos anuentes",
      "Drawback, regimes especiais e ex-tarifário",
    ],
  },
  {
    number: "02",
    title: "Logística Internacional",
    image: "/images/logistica.webp",
    alt: "Operação logística internacional em ambiente portuário",
    description:
      "Planejamento multimodal para equilibrar prazo, custo e previsibilidade, da coleta à entrega.",
    items: [
      "Escolha do modal mais adequado",
      "Análise de Incoterms e custos",
      "Gestão de processos door-to-door",
      "Coletas nacionais e internacionais",
    ],
  },
  {
    number: "03",
    title: "Negócios Internacionais",
    image: "/images/negocios.webp",
    alt: "Rede global de negócios e conexões internacionais",
    description:
      "Inteligência de mercado e uma rede de parceiros para aproximar sua empresa de novas oportunidades.",
    items: [
      "Busca por fornecedores internacionais",
      "Prospecção de clientes e parceiros",
      "Análises com estatísticas oficiais",
      "Apoio em negociações multiculturais",
    ],
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Planejamento",
    text: "Entendemos a carga, o mercado e os objetivos da operação.",
  },
  {
    number: "02",
    title: "Logística",
    text: "Definimos modal, Incoterm, custos e a rota mais adequada.",
  },
  {
    number: "03",
    title: "Desembaraço",
    text: "Coordenamos documentos, órgãos anuentes e procedimentos aduaneiros.",
  },
  {
    number: "04",
    title: "Entrega",
    text: "Acompanhamos o processo até a chegada ao destino combinado.",
  },
];

export const values = [
  {
    title: "Comprometimento",
    text: "Cuidado com os recursos, ativos e objetivos de cada cliente.",
  },
  {
    title: "Flexibilidade",
    text: "Soluções ajustadas à realidade e às prioridades de cada operação.",
  },
  {
    title: "Excelência",
    text: "Atendimento dedicado, conhecimento técnico e execução consistente.",
  },
  {
    title: "Ética",
    text: "Transparência e responsabilidade em todas as relações e condutas.",
  },
];

export const clients = [
  { src: "/clients/amigos-do-vinho.webp", alt: "Amigos dos Vinhos" },
  { src: "/clients/cv-medical.webp", alt: "CV Medical" },
  { src: "/clients/lupa.webp", alt: "Lupa" },
  { src: "/clients/sea-river.webp", alt: "Sea River" },
  { src: "/clients/vinho-e-mare.webp", alt: "Vinho e Maré" },
  { src: "/clients/visa-fertil.webp", alt: "Visa Fertil" },
  { src: "/clients/lj-pedro.webp", alt: "LJ Pedro" },
  { src: "/clients/saje.webp", alt: "SAJE" },
  { src: "/clients/vermon.webp", alt: "Vermon" },
  { src: "/clients/che.webp", alt: "CHE" },
];

export const contact = {
  phoneDisplay: "(41) 3385-7721",
  phoneHref: "tel:+554133857721",
  email: "operacional@marsilcomex.com.br",
  address:
    "Av. Marechal Mascarenhas de Moraes, 1.229 — Sala 02, Atuba, Curitiba — PR, CEP 82.620-300",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=Av.%20Marechal%20Mascarenhas%20de%20Moraes%201229%20Curitiba%20PR",
  mapEmbed:
    "https://www.google.com/maps?q=Av.%20Marechal%20Mascarenhas%20de%20Moraes%201229%2C%20Curitiba%2C%20PR&output=embed",
};

export const whatsappNumber = "554133857721";

export function buildWhatsappUrl(form: HTMLFormElement) {
  const data = new FormData(form);
  const name = String(data.get("nome") ?? "").trim();
  const company = String(data.get("empresa") ?? "").trim();
  const operation = String(data.get("operacao") ?? "").trim();
  const message = String(data.get("mensagem") ?? "").trim();

  const text = [
    "Olá, Marsil! Gostaria de solicitar um orçamento.",
    "",
    `Nome: ${name}`,
    company ? `Empresa: ${company}` : "",
    `Tipo de operação: ${operation}`,
    `Necessidade: ${message}`,
  ]
    .filter(Boolean)
    .join("\n");

  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function buildDirectWhatsappUrl() {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Olá, Marsil! Gostaria de conversar sobre uma operação de comércio exterior.",
  )}`;
}
