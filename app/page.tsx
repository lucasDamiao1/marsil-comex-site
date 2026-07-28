"use client";

import Image from "next/image";
import { FormEvent, useEffect, useState } from "react";

const services = [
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

const processSteps = [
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

const values = [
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

const clients = [
  {
    src: "/clients/amigos-do-vinho.webp",
    alt: "Amigos dos Vinhos",
  },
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

const whatsappNumber = "554133857721";

function buildWhatsappUrl(form: HTMLFormElement) {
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

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formReady, setFormReady] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const revealElements = document.querySelectorAll<HTMLElement>(
      "[data-reveal]",
    );

    if (reducedMotion) {
      revealElements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    revealElements.forEach((element) => observer.observe(element));

    const updateParallax = () => {
      const offset = Math.min(window.scrollY * 0.045, 28);
      document.documentElement.style.setProperty(
        "--hero-parallax",
        `${offset}px`,
      );
    };

    updateParallax();
    window.addEventListener("scroll", updateParallax, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateParallax);
    };
  }, []);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;

    if (!form.reportValidity()) {
      setFormReady(false);
      return;
    }

    setFormReady(true);
    window.open(buildWhatsappUrl(form), "_blank", "noopener,noreferrer");
  }

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>

      <header className="site-header">
        <a
          className="brand"
          href="#inicio"
          aria-label="Marsil — voltar ao início"
          onClick={closeMenu}
        >
          <span className="brand-mark">
            <Image
              src="/brand/marsil-logo.webp"
              alt=""
              width={42}
              height={52}
              unoptimized
              priority
            />
          </span>
          <span className="brand-copy">
            <strong>Marsil</strong>
            <small>Comércio Exterior</small>
          </span>
        </a>

        <nav
          className={`main-nav ${menuOpen ? "is-open" : ""}`}
          aria-label="Navegação principal"
        >
          <a href="#servicos" onClick={closeMenu}>
            Serviços
          </a>
          <a href="#processo" onClick={closeMenu}>
            Como atuamos
          </a>
          <a href="#empresa" onClick={closeMenu}>
            A Marsil
          </a>
          <a href="#clientes" onClick={closeMenu}>
            Clientes
          </a>
          <a href="#contato" onClick={closeMenu}>
            Contato
          </a>
        </nav>

        <a className="header-cta" href="#contato">
          Solicitar orçamento
          <span aria-hidden="true">↗</span>
        </a>

        <button
          className={`menu-toggle ${menuOpen ? "is-open" : ""}`}
          type="button"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((current) => !current)}
        >
          <span />
          <span />
        </button>
      </header>

      <main id="conteudo">
        <section className="hero" id="inicio" aria-labelledby="hero-title">
          <Image
            className="hero-image"
            src="/images/hero-port-pexels.jpg"
            alt="Navio de carga sendo movimentado em um porto internacional"
            fill
            sizes="100vw"
            unoptimized
            priority
          />
          <div className="hero-overlay" />
          <div className="hero-grid" aria-hidden="true" />
          <div className="route-orbit route-orbit-one" aria-hidden="true">
            <i />
          </div>
          <div className="route-orbit route-orbit-two" aria-hidden="true">
            <i />
          </div>

          <div className="hero-content page-shell">
            <div className="hero-copy" data-reveal>
              <p className="eyebrow">
                <span />
                Logística &amp; consultoria em comércio exterior
              </p>
              <h1 id="hero-title">
                Comércio exterior conduzido com{" "}
                <em>precisão.</em>
              </h1>
              <p className="hero-lead">
                Da origem ao destino, a Marsil integra assessoria aduaneira,
                logística internacional e inteligência de negócios para tornar
                operações globais mais seguras e eficientes.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#contato">
                  Solicitar orçamento
                  <span aria-hidden="true">↗</span>
                </a>
                <a className="text-link text-link-light" href="#servicos">
                  Conheça nossas soluções
                  <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>

            <aside className="hero-dossier" data-reveal>
              <div className="dossier-topline">
                <span>Origem</span>
                <span className="dossier-route" aria-hidden="true">
                  <i />
                </span>
                <span>Destino</span>
              </div>
              <p>Curitiba</p>
              <strong>Conectada ao mundo</strong>
              <small>
                Planejamento técnico e acompanhamento em todas as etapas.
              </small>
              <div className="dossier-code">
                <span>BR — CWB</span>
                <span>25°25′S</span>
              </div>
            </aside>
          </div>

          <div className="hero-index page-shell" aria-hidden="true">
            <span>01</span>
            <span>Marsil / Comércio Exterior</span>
            <span>Role para explorar</span>
          </div>
        </section>

        <section className="trust-rail" aria-label="Áreas de atuação">
          <div className="page-shell trust-grid">
            <p>
              <span>01</span>
              Conformidade aduaneira
            </p>
            <p>
              <span>02</span>
              Coordenação door-to-door
            </p>
            <p>
              <span>03</span>
              Conexões internacionais
            </p>
            <p className="trust-note">Conhecimento que movimenta operações.</p>
          </div>
        </section>

        <section className="section services-section" id="servicos">
          <div className="page-shell">
            <div className="section-heading" data-reveal>
              <div>
                <p className="eyebrow eyebrow-dark">
                  <span />
                  Soluções integradas
                </p>
                <h2>
                  Uma visão completa.
                  <br />
                  <em>Três frentes de atuação.</em>
                </h2>
              </div>
              <p>
                Cada operação exige decisões coordenadas. Reunimos conhecimento
                técnico, gestão logística e inteligência comercial em uma
                atuação próxima e flexível.
              </p>
            </div>

            <div className="services-grid">
              {services.map((service, index) => (
                <article
                  className="service-card"
                  data-reveal
                  style={{ "--delay": `${index * 110}ms` } as React.CSSProperties}
                  key={service.title}
                >
                  <div className="service-visual">
                    <Image
                      src={service.image}
                      alt={service.alt}
                      fill
                      sizes="(max-width: 760px) 100vw, 33vw"
                      unoptimized
                    />
                    <span>{service.number}</span>
                  </div>
                  <div className="service-content">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <ul>
                      {service.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section process-section" id="processo">
          <div className="process-watermark" aria-hidden="true">
            ROTA
          </div>
          <div className="page-shell">
            <div className="process-intro" data-reveal>
              <p className="eyebrow">
                <span />
                Operação coordenada
              </p>
              <h2>
                Do primeiro plano
                <br />
                à entrega final.
              </h2>
              <p>
                Atuamos como um ponto de coordenação entre fornecedores,
                transportadores, órgãos anuentes e sua empresa.
              </p>
            </div>

            <div className="process-track" data-reveal>
              <div className="process-line" aria-hidden="true">
                <i />
              </div>
              {processSteps.map((step) => (
                <article className="process-step" key={step.number}>
                  <span className="process-point" aria-hidden="true" />
                  <small>{step.number}</small>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              ))}
            </div>

            <div className="process-footer" data-reveal>
              <p>
                <span>01</span> Importação
              </p>
              <p>
                <span>02</span> Exportação
              </p>
              <p>
                <span>03</span> Consultoria
              </p>
            </div>
          </div>
        </section>

        <section className="section about-section" id="empresa">
          <div className="page-shell about-layout">
            <div className="about-visual" data-reveal>
              <Image
                src="/images/hero-port.jpg"
                alt="Navios e equipamentos em operação portuária"
                fill
                sizes="(max-width: 900px) 100vw, 45vw"
                unoptimized
              />
              <div className="about-stamp">
                <strong>M</strong>
                <span>
                  Curitiba
                  <br />
                  Brasil
                </span>
              </div>
              <p>Logística global com presença próxima.</p>
            </div>

            <div className="about-copy" data-reveal>
              <p className="eyebrow eyebrow-dark">
                <span />
                Quem somos
              </p>
              <h2>
                Experiência que transforma complexidade em{" "}
                <em>direção.</em>
              </h2>
              <p className="about-lead">
                A Marsil é uma empresa de assessoria e consultoria em comércio
                exterior formada por profissionais com ampla experiência em
                logística internacional, importação, exportação e desembaraço
                aduaneiro.
              </p>
              <p>
                Oferecemos suporte em todos os trâmites necessários à operação,
                do ponto de coleta no fornecedor até a entrega ao destinatário,
                com soluções personalizadas, flexibilidade e atenção aos custos.
              </p>
              <a className="text-link" href="#contato">
                Fale com nossos especialistas
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <div className="page-shell values-grid">
            {values.map((value, index) => (
              <article
                data-reveal
                style={{ "--delay": `${index * 80}ms` } as React.CSSProperties}
                key={value.title}
              >
                <span>0{index + 1}</span>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="clients-section" id="clientes">
          <div className="page-shell clients-heading" data-reveal>
            <div>
              <p className="eyebrow eyebrow-dark">
                <span />
                Confiança construída
              </p>
              <h2>Empresas que já navegaram conosco.</h2>
            </div>
            <p>
              Relações duradouras começam com uma operação bem conduzida.
            </p>
          </div>

          <div className="client-marquee" aria-label="Clientes da Marsil">
            <div className="client-track">
              {[...clients, ...clients].map((client, index) => (
                <div
                  className="client-logo"
                  key={`${client.alt}-${index}`}
                  aria-hidden={index >= clients.length}
                >
                  <Image
                    src={client.src}
                    alt={index < clients.length ? client.alt : ""}
                    width={180}
                    height={80}
                    sizes="180px"
                    unoptimized
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contato">
          <div className="contact-grid" aria-hidden="true" />
          <div className="page-shell contact-layout">
            <div className="contact-copy" data-reveal>
              <p className="eyebrow">
                <span />
                Vamos conversar
              </p>
              <h2>
                Sua próxima operação começa com uma{" "}
                <em>boa rota.</em>
              </h2>
              <p>
                Conte brevemente o que sua empresa precisa. Organizamos as
                informações e iniciamos a conversa diretamente pelo WhatsApp.
              </p>

              <div className="contact-details">
                <a href="tel:+554133857721">
                  <small>Telefone</small>
                  <strong>(41) 3385-7721</strong>
                </a>
                <a href="mailto:operacional@marsilcomex.com.br">
                  <small>E-mail</small>
                  <strong>operacional@marsilcomex.com.br</strong>
                </a>
                <div>
                  <small>Endereço</small>
                  <strong>
                    Av. Marechal Mascarenhas de Moraes, 1.229 — Sala 02
                    <br />
                    Atuba, Curitiba — PR, CEP 82.620-300
                  </strong>
                </div>
              </div>
            </div>

            <form
              className="contact-form"
              onSubmit={handleSubmit}
              noValidate={false}
              data-testid="quote-form"
              data-reveal
            >
              <div className="form-heading">
                <span>Solicitação / 01</span>
                <p>Conte sobre a sua operação</p>
              </div>

              <label>
                <span>Seu nome *</span>
                <input
                  name="nome"
                  type="text"
                  autoComplete="name"
                  placeholder="Como podemos chamar você?"
                  required
                />
              </label>

              <label>
                <span>Empresa</span>
                <input
                  name="empresa"
                  type="text"
                  autoComplete="organization"
                  placeholder="Nome da empresa"
                />
              </label>

              <label>
                <span>Tipo de operação *</span>
                <select name="operacao" defaultValue="" required>
                  <option value="" disabled>
                    Selecione uma opção
                  </option>
                  <option>Importação</option>
                  <option>Exportação</option>
                  <option>Assessoria Aduaneira</option>
                  <option>Logística Internacional</option>
                  <option>Negócios Internacionais</option>
                  <option>Outro</option>
                </select>
              </label>

              <label>
                <span>Como podemos ajudar? *</span>
                <textarea
                  name="mensagem"
                  rows={4}
                  placeholder="Descreva sua necessidade, origem, destino ou prazo."
                  required
                />
              </label>

              <button className="button button-copper" type="submit">
                Continuar no WhatsApp
                <span aria-hidden="true">↗</span>
              </button>
              <p className="form-note">
                Nenhum dado é armazenado neste site.
              </p>
              <p
                className="form-status"
                role="status"
                aria-live="polite"
              >
                {formReady
                  ? "Mensagem preparada. O WhatsApp foi aberto em uma nova aba."
                  : ""}
              </p>
            </form>
          </div>

          <div className="page-shell map-panel" data-reveal>
            <div className="map-label">
              <span>Base operacional</span>
              <strong>Curitiba — Paraná</strong>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Av.%20Marechal%20Mascarenhas%20de%20Moraes%201229%20Curitiba%20PR"
                target="_blank"
                rel="noreferrer"
              >
                Abrir no Google Maps ↗
              </a>
            </div>
            <iframe
              title="Localização da Marsil em Curitiba"
              src="https://www.google.com/maps?q=Av.%20Marechal%20Mascarenhas%20de%20Moraes%201229%2C%20Curitiba%2C%20PR&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-shell footer-grid">
          <div className="footer-brand">
            <span className="brand-mark">
              <Image
                src="/brand/marsil-logo.webp"
                alt=""
                width={42}
                height={52}
                unoptimized
              />
            </span>
            <div>
              <strong>Marsil</strong>
              <p>Logística e Consultoria em Comércio Exterior</p>
            </div>
          </div>
          <nav aria-label="Navegação do rodapé">
            <a href="#servicos">Serviços</a>
            <a href="#processo">Como atuamos</a>
            <a href="#empresa">A Marsil</a>
            <a href="#contato">Contato</a>
          </nav>
          <div className="footer-contact">
            <a href="tel:+554133857721">(41) 3385-7721</a>
            <a href="mailto:operacional@marsilcomex.com.br">
              operacional@marsilcomex.com.br
            </a>
          </div>
        </div>
        <div className="page-shell footer-bottom">
          <p>© 2026 Marsil. Todos os direitos reservados.</p>
          <p>Curitiba — Brasil / Conectada ao mundo</p>
        </div>
      </footer>

      <a
        className="whatsapp-float"
        href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
          "Olá, Marsil! Gostaria de conversar sobre uma operação de comércio exterior.",
        )}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Falar com a Marsil pelo WhatsApp"
      >
        <span>WA</span>
        <small>Fale conosco</small>
      </a>
    </>
  );
}
