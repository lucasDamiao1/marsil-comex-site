"use client";

import Image from "next/image";
import { FormEvent, useEffect, useState } from "react";
import {
  buildDirectWhatsappUrl,
  buildWhatsappUrl,
  clients,
  contact,
  processSteps,
  services,
  values,
} from "./site-data";
import {
  QuoteFormFields,
  VersionSwitcher,
  WhatsappIcon,
} from "./site-shared";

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
          <VersionSwitcher current="1" className="version-switcher-mobile" />
        </nav>

        <VersionSwitcher current="1" className="version-switcher-desktop" />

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
                <a href={contact.phoneHref}>
                  <small>Telefone</small>
                  <strong>{contact.phoneDisplay}</strong>
                </a>
                <a href={`mailto:${contact.email}`}>
                  <small>E-mail</small>
                  <strong>{contact.email}</strong>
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

              <QuoteFormFields />

              <button className="button button-copper" type="submit">
                <WhatsappIcon className="whatsapp-icon" />
                Continuar no WhatsApp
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
                href={contact.mapUrl}
                target="_blank"
                rel="noreferrer"
              >
                Abrir no Google Maps ↗
              </a>
            </div>
            <iframe
              title="Localização da Marsil em Curitiba"
              src={contact.mapEmbed}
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
            <a href={contact.phoneHref}>{contact.phoneDisplay}</a>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </div>
        </div>
        <div className="page-shell footer-bottom">
          <p>© 2026 Marsil. Todos os direitos reservados.</p>
          <p>Curitiba — Brasil / Conectada ao mundo</p>
        </div>
      </footer>

      <a
        className="whatsapp-float"
        href={buildDirectWhatsappUrl()}
        target="_blank"
        rel="noreferrer"
        aria-label="Falar com a Marsil pelo WhatsApp"
      >
        <WhatsappIcon className="whatsapp-float-icon" />
        <small>Fale conosco</small>
      </a>
    </>
  );
}
