"use client";

import {
  ArrowUpRight,
  CheckCircle2,
  Download,
  ExternalLink,
  Mail,
  Menu,
  Sparkles,
  X
} from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useState } from "react";
import { metrics, navItems, profile, projects, services, socials, stack } from "./data";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 }
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.11
    }
  }
};

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 1], [0, -180]);

  return (
    <main>
      <motion.div className="progress" style={{ scaleX: scrollYProgress }} />

      <header className="site-header">
        <a className="brand" href="#top" aria-label="CodeSheriff home">
          <span>CS</span>
          CodeSheriff
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`}>
              {item}
            </a>
          ))}
        </nav>

        <a className="header-cta" href={`mailto:${profile.email}`}>
          <Mail size={18} />
          Hire me
        </a>

        <button
          className="menu-button"
          type="button"
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen((value) => !value)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      {menuOpen ? (
        <motion.nav
          className="mobile-nav"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          aria-label="Mobile navigation"
        >
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>
              {item}
            </a>
          ))}
        </motion.nav>
      ) : null}

      <section className="hero section" id="top">
        <motion.div className="hero-visual" style={{ y: heroY }} aria-hidden="true">
          <div className="orbital orbital-one" />
          <div className="orbital orbital-two" />
          <div className="code-window">
            <div className="window-bar">
              <span />
              <span />
              <span />
            </div>
            <pre>{`const portfolio = {
  name: "CodeSheriff",
  craft: "web products",
  focus: ["speed", "clarity", "motion"]
};`}</pre>
          </div>
        </motion.div>

        <motion.div
          className="hero-copy"
          variants={stagger}
          initial="hidden"
          animate="visible"
        >
          <motion.p className="eyebrow" variants={fadeUp}>
            <Sparkles size={16} />
            {profile.availability}
          </motion.p>
          <motion.h1 variants={fadeUp}>
            {profile.name}
            <span>{profile.headline}</span>
          </motion.h1>
          <motion.p className="hero-summary" variants={fadeUp}>
            {profile.summary}
          </motion.p>
          <motion.div className="hero-actions" variants={fadeUp}>
            <a className="primary-button" href={`mailto:${profile.email}`}>
              <Mail size={18} />
              Start a project
            </a>
            <a className="secondary-button" href={profile.currentPortfolio} target="_blank">
              Current portfolio
              <ExternalLink size={18} />
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="metrics"
          variants={stagger}
          initial="hidden"
          animate="visible"
        >
          {metrics.map((metric) => (
            <motion.div key={metric.label} variants={fadeUp}>
              <strong>{metric.value}</strong>
              <span>{metric.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </section>

      <section className="section marquee-band" aria-label="Core capabilities">
        <div className="marquee">
          {[...stack, ...stack].map((item, index) => {
            const Icon = item.icon;
            return (
              <span key={`${item.name}-${index}`}>
                <Icon size={18} />
                {item.name}
              </span>
            );
          })}
        </div>
      </section>

      <section className="section work-section" id="work">
        <SectionIntro
          kicker="Selected work"
          title="Project stories built around trust, usability, and momentum."
          text="Use these as polished placeholders for your latest case studies, or swap in live projects from the existing portfolio."
        />

        <div className="project-grid">
          {projects.map((project, index) => (
            <motion.article
              className={`project-card accent-${project.accent}`}
              key={project.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              variants={fadeUp}
              transition={{ duration: 0.55, delay: index * 0.08 }}
            >
              <p>{project.type}</p>
              <h3>{project.title}</h3>
              <span>{project.description}</span>
              <div>
                {project.stack.map((item) => (
                  <small key={item}>{item}</small>
                ))}
              </div>
              <a href="#contact" aria-label={`Discuss ${project.title}`}>
                Discuss project
                <ArrowUpRight size={18} />
              </a>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="section split-section" id="services">
        <SectionIntro
          kicker="Services"
          title="A focused development partner for modern web products."
          text="The refreshed site positions CodeSheriff around outcomes: clean builds, thoughtful product structure, and interfaces that feel premium without getting in the way."
        />

        <div className="service-list">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.title}
                className="service-row"
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
              >
                <Icon size={26} />
                <div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section className="section stack-section" id="stack">
        <SectionIntro
          kicker="Stack"
          title="The tools behind fast, maintainable delivery."
          text="Built with Next.js and Framer Motion, the new workspace is ready for real deployment and future content updates."
        />

        <div className="stack-grid">
          {stack.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                className="stack-item"
                key={item.name}
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 260, damping: 18 }}
              >
                <Icon size={24} />
                <span>{item.name}</span>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="section contact-section" id="contact">
        <motion.div
          className="contact-panel"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <p className="eyebrow">
            <CheckCircle2 size={16} />
            {profile.location}
          </p>
          <h2>Have a product, website, or redesign in mind?</h2>
          <p>
            Send a short note with what you want to build, and CodeSheriff can help shape it
            into a polished web experience.
          </p>

          <div className="contact-actions">
            <a className="primary-button" href={`mailto:${profile.email}`}>
              <Mail size={18} />
              {profile.email}
            </a>
            <a className="secondary-button" href={profile.currentPortfolio} target="_blank">
              <Download size={18} />
              View current site
            </a>
          </div>
        </motion.div>
      </section>

      <footer>
        <p>© {new Date().getFullYear()} CodeSheriff. Built with Next.js and Framer Motion.</p>
        <div>
          {socials.map((social) => {
            const Icon = social.icon;
            return (
              <a key={social.label} href={social.href} aria-label={social.label} target="_blank">
                <Icon size={20} />
              </a>
            );
          })}
        </div>
      </footer>
    </main>
  );
}

function SectionIntro({
  kicker,
  title,
  text
}: {
  kicker: string;
  title: string;
  text: string;
}) {
  return (
    <motion.div
      className="section-intro"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.35 }}
      variants={stagger}
    >
      <motion.p className="eyebrow" variants={fadeUp}>
        {kicker}
      </motion.p>
      <motion.h2 variants={fadeUp}>{title}</motion.h2>
      <motion.span variants={fadeUp}>{text}</motion.span>
    </motion.div>
  );
}
