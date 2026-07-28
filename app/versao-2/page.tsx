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
} from "../site-data";
import {
  QuoteFormFields,
  VersionSwitcher,
  WhatsappIcon,
} from "../site-shared";
import styles from "./version-two.module.css";

export default function VersionTwoPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formReady, setFormReady] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const elements =
      document.querySelectorAll<HTMLElement>("[data-clean-reveal]");

    if (reducedMotion) {
      elements.forEach((element) => element.classList.add(styles.visible));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.visible);
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -5% 0px", threshold: 0.08 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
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
    <div className={styles.cleanSite}>
      <a className={styles.skipLink} href="#conteudo-v2">
        Pular para o conteúdo
      </a>

      <header className={styles.header}>
        <a
          className={styles.brand}
          href="#inicio"
          aria-label="Marsil — voltar ao início"
          onClick={closeMenu}
        >
          <Image
            src="/brand/marsil-logo.webp"
            alt=""
            width={38}
            height={48}
            unoptimized
            priority
          />
          <span>
            <strong>Marsil</strong>
            <small>Comércio Exterior</small>
          </span>
        </a>

        <nav
          className={`${styles.nav} ${menuOpen ? styles.navOpen : ""}`}
          aria-label="Navegação principal"
        >
          <a href="#servicos" onClick={closeMenu}>
            Serviços
          </a>
          <a href="#como-atuamos" onClick={closeMenu}>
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
          <VersionSwitcher current="2" className={styles.switcherMobile} />
        </nav>

        <VersionSwitcher current="2" className={styles.switcherDesktop} />

        <a className={styles.headerCta} href="#contato">
          Solicitar orçamento
        </a>

        <button
          className={`${styles.menuButton} ${menuOpen ? styles.menuOpen : ""}`}
          type="button"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((current) => !current)}
        >
          <span />
          <span />
          <span />
        </button>
      </header>

      <main id="conteudo-v2">
        <section className={styles.hero} id="inicio">
          <div className={styles.heroCopy} data-clean-reveal>
            <p className={styles.eyebrow}>Assessoria em comércio exterior</p>
            <h1>
              Decisões mais seguras para operações que atravessam fronteiras.
            </h1>
            <p className={styles.heroLead}>
              A Marsil reúne conhecimento aduaneiro, coordenação logística e
              inteligência de negócios para acompanhar sua empresa da origem ao
              destino.
            </p>
            <div className={styles.heroActions}>
              <a className={styles.primaryButton} href="#contato">
                Solicitar orçamento
              </a>
              <a
                className={styles.whatsappButton}
                href={buildDirectWhatsappUrl()}
                target="_blank"
                rel="noreferrer"
              >
                <WhatsappIcon />
                Falar pelo WhatsApp
              </a>
            </div>
            <div className={styles.heroHighlights}>
              <span>Importação</span>
              <span>Exportação</span>
              <span>Operação door-to-door</span>
            </div>
          </div>

          <div className={styles.heroVisual} data-clean-reveal>
            <Image
              src="/images/hero-port-pexels.jpg"
              alt="Operação de contêineres em porto internacional"
              fill
              sizes="(max-width: 860px) 100vw, 44vw"
              unoptimized
              priority
            />
            <div className={styles.heroNote}>
              <small>Atuação integrada</small>
              <strong>Da análise inicial à entrega.</strong>
            </div>
          </div>
        </section>

        <section className={styles.quickAccess} aria-label="Acesso rápido">
          <div>
            <span>Precisa importar ou exportar?</span>
            <strong>Encontre a orientação certa para cada etapa.</strong>
          </div>
          <a href="#servicos">Conheça os serviços</a>
          <a href="#como-atuamos">Entenda o processo</a>
          <a href="#contato">Fale com a equipe</a>
        </section>

        <section className={styles.section} id="servicos">
          <div
            className={`${styles.sectionIntro} ${styles.reveal}`}
            data-clean-reveal
          >
            <p className={styles.eyebrow}>Nossas soluções</p>
            <h2>O suporte necessário para conduzir sua operação.</h2>
            <p>
              Três áreas que trabalham de forma coordenada para reduzir
              incertezas e facilitar decisões ao longo do processo.
            </p>
          </div>

          <div className={styles.serviceList}>
            {services.map((service) => (
              <details
                className={`${styles.serviceItem} ${styles.reveal}`}
                data-clean-reveal
                key={service.title}
              >
                <summary>
                  <span className={styles.serviceNumber}>{service.number}</span>
                  <span className={styles.serviceTitle}>
                    <strong>{service.title}</strong>
                    <small>{service.description}</small>
                  </span>
                  <span className={styles.detailsAction}>
                    <span className={styles.detailsLabel}>Ver detalhes</span>
                    <i aria-hidden="true">+</i>
                  </span>
                </summary>
                <div className={styles.serviceDetails}>
                  <p>Como podemos apoiar:</p>
                  <ul>
                    {service.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <a href="#contato">Conversar sobre este serviço</a>
                </div>
              </details>
            ))}
          </div>
        </section>

        <section className={styles.processSection} id="como-atuamos">
          <div className={styles.processHeading} data-clean-reveal>
            <p className={styles.eyebrow}>Como atuamos</p>
            <h2>Um processo claro, acompanhado de ponta a ponta.</h2>
            <p>
              A Marsil conecta as pessoas, os documentos e os fornecedores
              envolvidos para que cada fase avance com organização.
            </p>
          </div>

          <div className={styles.processGrid}>
            {processSteps.map((step) => (
              <article
                className={styles.reveal}
                data-clean-reveal
                key={step.number}
              >
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.aboutSection} id="empresa">
          <div className={styles.aboutCopy} data-clean-reveal>
            <p className={styles.eyebrow}>Quem somos</p>
            <h2>Experiência técnica com atendimento próximo.</h2>
            <p className={styles.aboutLead}>
              A Marsil é uma empresa de assessoria e consultoria em comércio
              exterior formada por profissionais com experiência em logística
              internacional, importação, exportação e desembaraço aduaneiro.
            </p>
            <p>
              Oferecemos suporte nos trâmites necessários à operação, do ponto
              de coleta no fornecedor até a entrega ao destinatário, com
              soluções personalizadas, flexibilidade e atenção aos custos.
            </p>
            <a href="#contato">Fale com nossos especialistas</a>
          </div>

          <div className={styles.valuesGrid} data-clean-reveal>
            {values.map((value, index) => (
              <article key={value.title}>
                <span>0{index + 1}</span>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.clientsSection} id="clientes">
          <div className={styles.clientsHeading} data-clean-reveal>
            <div>
              <p className={styles.eyebrow}>Relações de confiança</p>
              <h2>Empresas que contam com a Marsil.</h2>
            </div>
            <p>
              Atendimento técnico, flexível e comprometido com a realidade de
              cada operação.
            </p>
          </div>

          <div className={styles.clientsGrid} data-clean-reveal>
            {clients.map((client) => (
              <div key={client.alt}>
                <Image
                  src={client.src}
                  alt={client.alt}
                  width={160}
                  height={70}
                  sizes="160px"
                  unoptimized
                />
              </div>
            ))}
          </div>
        </section>

        <section className={styles.contactSection} id="contato">
          <div className={styles.contactIntro} data-clean-reveal>
            <p className={styles.eyebrow}>Contato</p>
            <h2>Vamos entender a sua próxima operação?</h2>
            <p>
              Envie as informações iniciais e continue a conversa diretamente
              pelo WhatsApp, sem cadastro e sem armazenamento de dados.
            </p>

            <div className={styles.contactCards}>
              <a href={contact.phoneHref}>
                <small>Telefone</small>
                <strong>{contact.phoneDisplay}</strong>
              </a>
              <a href={`mailto:${contact.email}`}>
                <small>E-mail</small>
                <strong>{contact.email}</strong>
              </a>
              <a href={contact.mapUrl} target="_blank" rel="noreferrer">
                <small>Endereço</small>
                <strong>{contact.address}</strong>
              </a>
            </div>
          </div>

          <form
            className={styles.cleanForm}
            onSubmit={handleSubmit}
            data-testid="quote-form-v2"
            data-clean-reveal
          >
            <div className={styles.formHeading}>
              <span>Solicitação de orçamento</span>
              <p>Conte brevemente o que sua empresa precisa.</p>
            </div>
            <QuoteFormFields />
            <button type="submit">
              <WhatsappIcon />
              Continuar no WhatsApp
            </button>
            <p className={styles.formNote}>
              Nenhum dado é armazenado neste site.
            </p>
            <p className={styles.formStatus} role="status" aria-live="polite">
              {formReady
                ? "Mensagem preparada. O WhatsApp foi aberto em uma nova aba."
                : ""}
            </p>
          </form>

          <div className={styles.mapPanel} data-clean-reveal>
            <div>
              <small>Base operacional</small>
              <strong>Curitiba — Paraná</strong>
              <a href={contact.mapUrl} target="_blank" rel="noreferrer">
                Abrir no Google Maps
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

      <footer className={styles.footer}>
        <div className={styles.footerMain}>
          <div className={styles.footerBrand}>
            <Image
              src="/brand/marsil-logo.webp"
              alt=""
              width={38}
              height={48}
              unoptimized
            />
            <div>
              <strong>Marsil</strong>
              <p>Logística e Consultoria em Comércio Exterior</p>
            </div>
          </div>
          <nav aria-label="Navegação do rodapé">
            <a href="#servicos">Serviços</a>
            <a href="#como-atuamos">Como atuamos</a>
            <a href="#empresa">A Marsil</a>
            <a href="#contato">Contato</a>
          </nav>
          <div className={styles.footerContact}>
            <a href={contact.phoneHref}>{contact.phoneDisplay}</a>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </div>
        </div>
        <div className={styles.footerBottom}>
          <p>© 2026 Marsil. Todos os direitos reservados.</p>
          <VersionSwitcher current="2" />
        </div>
      </footer>

      <a
        className={styles.whatsappFloat}
        href={buildDirectWhatsappUrl()}
        target="_blank"
        rel="noreferrer"
        aria-label="Falar com a Marsil pelo WhatsApp"
      >
        <WhatsappIcon />
        <span>Fale conosco</span>
      </a>
    </div>
  );
}
