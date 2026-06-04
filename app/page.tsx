"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaArrowRight, FaCheck, FaEnvelope, FaExternalLinkAlt } from "react-icons/fa";
import { Section } from "@/components/Section";
import { HeroEcosystem } from "@/components/HeroEcosystem";
import { Reveal } from "@/components/Reveal";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { Portrait } from "@/components/Portrait";
import { contactLinks, journey, metrics, projects, solutions, techGroups, testimonials, workflow, FaLinkedin, SiCalendly } from "@/lib/site-data";

function Header() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-background/70 backdrop-blur-2xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-10" aria-label="Primary navigation">
        <a href="#home" className="font-display text-lg font-semibold tracking-tight text-white">IJO<span className="text-primary">.</span></a>
        <div className="hidden items-center gap-7 text-sm text-muted md:flex">
          {["Ecosystem", "Solutions", "Projects", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="transition hover:text-white">{item}</a>
          ))}
        </div>
        <a href={contactLinks.email} className="rounded-full border border-primary/40 px-4 py-2 text-sm font-medium text-white transition hover:border-primary hover:bg-primary/10">Book Discovery Call</a>
      </nav>
    </header>
  );
}

function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, 120]);

  return (
    <section id="home" className="relative overflow-hidden px-5 pb-20 pt-32 sm:px-8 lg:px-10 lg:pb-28 lg:pt-40">
      <motion.div style={{ y }} className="grid-mask absolute inset-0 opacity-70" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
        <Reveal>
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-muted backdrop-blur-xl">
              <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_20px_#00d4ff]" />
              Systems architecture for scaling teams
            </div>
            <h1 className="font-display text-5xl font-semibold tracking-[-0.06em] text-white sm:text-6xl lg:text-7xl">
              Building Systems That <span className="text-gradient">Scale Businesses</span>
            </h1>
            <p className="mt-6 text-lg font-medium text-primary sm:text-xl">CRM Architecture • Workflow Automation • Digital Operations • Data-Driven Solutions</p>
            <p className="mt-6 max-w-2xl text-base leading-8 text-muted sm:text-lg">
              I design scalable business systems, CRM ecosystems, automation workflows, and digital experiences that help businesses eliminate bottlenecks, improve visibility, and accelerate growth.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a href="#projects" className="group inline-flex items-center justify-center gap-3 rounded-full bg-primary px-6 py-4 font-semibold text-slate-950 shadow-[0_0_36px_rgba(0,212,255,0.28)] transition hover:-translate-y-1 hover:bg-white">
                View Case Studies <FaArrowRight className="transition group-hover:translate-x-1" />
              </a>
              <a href={contactLinks.email} className="inline-flex items-center justify-center rounded-full border border-white/15 px-6 py-4 font-semibold text-white transition hover:-translate-y-1 hover:border-secondary hover:bg-secondary/10">
                Book Discovery Call
              </a>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.18}>
          <HeroEcosystem />
        </Reveal>
      </div>
    </section>
  );
}

function TechEcosystem() {
  return (
    <Section id="ecosystem" eyebrow="Trusted Technology Ecosystem" title="Integrated platforms for modern operations">
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-5">
        {techGroups.map((group, groupIndex) => (
          <Reveal key={group.title} delay={groupIndex * 0.06}>
            <div className="glass-panel h-full rounded-3xl p-5">
              <h3 className="min-h-12 font-display text-lg font-semibold text-white">{group.title}</h3>
              <div className="mt-5 space-y-3">
                {group.items.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <motion.div key={item.name} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-3" whileHover={{ x: 4, borderColor: "rgba(0,212,255,0.45)" }} transition={{ delay: index * 0.01 }}>
                      {Icon && <Icon className="text-xl text-primary" aria-hidden="true" />}
                      <span className="text-sm text-slate-200">{item.name}</span>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function Solutions() {
  return (
    <Section id="solutions" eyebrow="Core Solutions" title="Enterprise systems thinking, practical execution">
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {solutions.map((solution, index) => {
          const Icon = solution.icon;
          return (
            <Reveal key={solution.title} delay={index * 0.05}>
              <motion.article className="premium-border glass-panel group h-full rounded-[2rem] p-6" whileHover={{ y: -8, scale: 1.01 }}>
                <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-2xl text-primary ring-1 ring-primary/30 transition group-hover:bg-primary group-hover:text-slate-950">
                  <Icon aria-hidden="true" />
                </div>
                <h3 className="font-display text-2xl font-semibold tracking-[-0.03em] text-white">{solution.title}</h3>
                <p className="mt-4 leading-7 text-muted">{solution.description}</p>
              </motion.article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

function About() {
  return (
    <Section id="about" className="pt-10">
      <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal><Portrait /></Reveal>
        <Reveal delay={0.12}>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-primary">About</p>
          <h2 className="font-display text-4xl font-semibold tracking-[-0.05em] text-white sm:text-5xl">Bridging Business Operations and Technology</h2>
          <p className="mt-6 text-lg leading-8 text-muted">
            I specialize in designing scalable business processes that improve efficiency, reduce manual work, and enhance customer experiences. My expertise spans CRM administration, workflow automation, website management, systems integration, and operational design.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4">
            {metrics.map((metric) => <AnimatedCounter key={metric.label} {...metric} />)}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

function ProjectVisual({ variant }: { variant: string }) {
  if (variant === "workflow") {
    return <div className="flex flex-wrap items-center gap-2">{workflow.map((step, index) => <div key={step} className="flex items-center gap-2"><span className="rounded-xl bg-primary/10 px-3 py-2 text-sm text-primary">{step}</span>{index < workflow.length - 1 && <FaArrowRight className="text-muted" />}</div>)}</div>;
  }
  if (variant === "portal") {
    return <div className="grid gap-2 sm:grid-cols-3">{journey.map((step, index) => <div key={step} className="rounded-2xl border border-white/10 bg-white/[0.04] p-3"><p className="text-xs text-secondary">0{index + 1}</p><p className="mt-1 text-sm text-white">{step}</p></div>)}</div>;
  }
  return (
    <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-4">
      <div className="mb-4 flex gap-2"><span className="h-3 w-3 rounded-full bg-red-400" /><span className="h-3 w-3 rounded-full bg-yellow-400" /><span className="h-3 w-3 rounded-full bg-green-400" /></div>
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="h-24 rounded-2xl bg-gradient-to-br from-primary/25 to-white/5" />
        <div className="h-24 rounded-2xl bg-gradient-to-br from-secondary/25 to-white/5" />
        <div className="h-24 rounded-2xl bg-gradient-to-br from-purple-400/20 to-white/5" />
      </div>
      <div className="mt-4 space-y-2">{[72, 54, 86].map((width) => <div key={width} className="h-2 rounded-full bg-white/10"><div className="h-full rounded-full bg-primary/70" style={{ width: `${width}%` }} /></div>)}</div>
    </div>
  );
}

function Projects() {
  return (
    <Section id="projects" eyebrow="Featured Projects" title="Case studies built around clarity, automation, and scale">
      <div className="grid gap-6 lg:grid-cols-2">
        {projects.map((project, index) => (
          <Reveal key={project.title} delay={(index % 2) * 0.08}>
            <motion.article className="glass-panel h-full rounded-[2rem] p-6" whileHover={{ y: -6 }}>
              <div className="mb-6"><ProjectVisual variant={project.variant} /></div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-secondary">{project.eyebrow}</p>
              <h3 className="mt-3 font-display text-2xl font-semibold tracking-[-0.03em] text-white">{project.title}</h3>
              <p className="mt-4 leading-7 text-muted">{project.description}</p>
              <div className="mt-6 flex flex-wrap gap-2">{project.tech.map((tech) => <span key={tech} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-slate-200">{tech}</span>)}</div>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function Testimonials() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setActive((current) => (current + 1) % testimonials.length), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <Section eyebrow="Testimonials" title="Operational impact, expressed simply">
      <div className="mx-auto max-w-4xl">
        <motion.div key={active} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} className="glass-panel rounded-[2rem] p-8 sm:p-10">
          <p className="font-display text-2xl leading-relaxed text-white sm:text-3xl">“{testimonials[active].quote}”</p>
          <div className="mt-8 flex items-center justify-between gap-5 border-t border-white/10 pt-6">
            <div><p className="font-semibold text-white">{testimonials[active].name}</p><p className="text-sm text-muted">{testimonials[active].role}</p></div>
            <div className="flex gap-2">{testimonials.map((testimonial, index) => <button key={testimonial.name} onClick={() => setActive(index)} className={`h-2.5 rounded-full transition-all ${active === index ? "w-8 bg-primary" : "w-2.5 bg-white/20"}`} aria-label={`Show testimonial ${index + 1}`} />)}</div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}

function Contact() {
  return (
    <Section id="contact" className="pb-10">
      <div className="premium-border glass-panel relative overflow-hidden rounded-[2.5rem] p-6 sm:p-10 lg:p-14">
        <div className="absolute inset-0 opacity-40 grid-mask" />
        {Array.from({ length: 18 }).map((_, index) => <motion.span key={index} className="absolute h-1.5 w-1.5 rounded-full bg-primary" style={{ left: `${(index * 37) % 100}%`, top: `${(index * 53) % 100}%` }} animate={{ opacity: [0.1, 0.8, 0.1], scale: [1, 1.8, 1] }} transition={{ duration: 3 + (index % 5), repeat: Infinity }} />)}
        <div className="relative grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-primary">Contact</p>
            <h2 className="font-display text-4xl font-semibold tracking-[-0.05em] text-white sm:text-6xl">Let's Build Smarter Systems Together</h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">If your operations are ready for better visibility, cleaner automation, and technology that feels intentional, let’s architect the next system.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href={contactLinks.email} className="inline-flex items-center justify-center gap-3 rounded-full bg-primary px-5 py-3 font-semibold text-slate-950"><FaEnvelope /> israeljan.78@gmail.com</a>
              <a href={contactLinks.linkedin} className="inline-flex items-center justify-center gap-3 rounded-full border border-white/15 px-5 py-3 font-semibold text-white"><FaLinkedin /> LinkedIn <FaExternalLinkAlt className="text-xs" /></a>
              <a href={contactLinks.calendly} className="inline-flex items-center justify-center gap-3 rounded-full border border-secondary/50 px-5 py-3 font-semibold text-white"><SiCalendly /> Calendly Button</a>
            </div>
          </div>
          <Portrait compact />
        </div>
      </div>
    </Section>
  );
}

function SystemRibbon() {
  return (
    <div className="border-y border-white/10 bg-white/[0.03] py-4">
      <div className="mx-auto flex max-w-7xl flex-wrap justify-center gap-4 px-5 text-sm text-muted sm:gap-8">
        {["CRM Architecture", "Workflow Automation", "Digital Operations", "Data Reporting", "AI Systems"].map((item) => <span key={item} className="inline-flex items-center gap-2"><FaCheck className="text-primary" />{item}</span>)}
      </div>
    </div>
  );
}

export default function Home() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".gsap-lift").forEach((element) => {
        gsap.fromTo(element, { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, scrollTrigger: { trigger: element, start: "top 84%" } });
      });
    }, rootRef);
    return () => context.revert();
  }, []);

  return (
    <>
      <Header />
      <main ref={rootRef}>
        <Hero />
        <SystemRibbon />
        <TechEcosystem />
        <Solutions />
        <About />
        <Projects />
        <Testimonials />
        <Contact />
      </main>
      <footer className="mx-auto max-w-7xl px-5 py-8 text-center text-sm text-muted sm:px-8 lg:px-10">© 2026 Israel Jan. Otieno. Systems, automation, and digital operations.</footer>
    </>
  );
}
