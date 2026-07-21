"use client";

import { useState } from "react";

type Lang = "pt" | "en";

const copy = {
  pt: {
    available: "Disponível para projetos selecionados · 2025",
    intro: "Eu transformo ideias ambiciosas em experiências digitais que as pessoas lembram.",
    hero: "Sites que",
    heroItalic: "fazem barulho.",
    detail: "Design, tecnologia e um pouco de obsessão por detalhes.",
    work: "Trabalhos selecionados",
    workItalic: "já saíram.",
    aboutLabel: "Sobre",
    aboutTitle: "Olá, eu sou Joedson.",
    aboutItalic: "Prazer.",
    aboutText: "Sou um desenvolvedor front-end brasileiro especializado em Shopify e experiências digitais de alta conversão. Combino JavaScript, React, Liquid e direção visual para transformar ideias em interfaces rápidas, claras e memoráveis.",
    contactLabel: "Vamos criar algo",
    contactTitle: "Tem uma ideia",
    contactItalic: "na cabeça?",
    contactSub: "Me escreve",
    talk: "Vamos conversar",
    references: "Pesquisa visual: BJJ Fanatics · Catori Life · Bailey’s CBD · Joyride Harness · Dynamic Test Prep · Strong & Fit · Clench Fitness.",
    back: "Voltar ao topo"
  },
  en: {
    available: "Available for selected projects · 2025",
    intro: "I turn ambitious ideas into digital experiences people remember.",
    hero: "Websites that",
    heroItalic: "make noise.",
    detail: "Design, technology and a little obsession with details.",
    work: "Selected work",
    workItalic: "out there.",
    aboutLabel: "About",
    aboutTitle: "Hi, I’m Joedson.",
    aboutItalic: "Nice to meet you.",
    aboutText: "I’m a Brazilian front-end developer specializing in Shopify and high-converting digital experiences. I combine JavaScript, React, Liquid and visual direction to turn ideas into fast, clear and memorable interfaces.",
    contactLabel: "Let’s make something",
    contactTitle: "Got an idea",
    contactItalic: "in mind?",
    contactSub: "Drop me a line",
    talk: "Let’s talk",
    references: "Visual research: BJJ Fanatics · Catori Life · Bailey’s CBD · Joyride Harness · Dynamic Test Prep · Strong & Fit · Clench Fitness.",
    back: "Back to top"
  }
} as const;

const projects = [
  { title: "BJJ Fanatics", type: "E-commerce · Sports", image: "https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&w=1400&q=85", tone: "bg-[#d7e9e3]" },
  { title: "Catori Life", type: "Luxury · Editorial", image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1400&q=85", tone: "bg-[#e3d9f1]" },
  { title: "Clench Fitness", type: "Wellness · DTC", image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=1400&q=85", tone: "bg-[#e7ddce]" }
];

const moreSites = [
  ["BJJ Fanatics", "https://bjjfanatics.com/"],
  ["Catori Life", "https://www.catorilife.com/"],
  ["Bailey's CBD", "https://baileyscbd.com/"],
  ["Joyride Harness", "https://joyrideharness.com/"],
  ["Dynamic Test Prep", "https://dynamictestprep.com/"],
  ["Strong & Fit", "https://strongandfit.com/"],
  ["Clench Fitness", "https://clenchfitness.com/"],
  ["Live Amaz", "https://liveamaz.com/"],
  ["Joey's Raw", "https://joeysraw.ca/"],
  ["Vôlei Granja", "https://volei-granja.vercel.app/"],
  ["Lightera", "https://lightera.com/"],
  ["Fireman's Brew", "https://www.firemansbrew.com/"],
  ["Revita Vibes", "https://revita-vibes.com/"]
] as const;

const services = { pt: ["Estratégia & direção", "Branding digital", "Web design", "Shopify & front-end"], en: ["Strategy & direction", "Digital branding", "Web design", "Shopify & front-end"] };

function InstagramIcon() { return <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-none stroke-current stroke-[1.7]"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" className="fill-current stroke-none"/></svg>; }
function GithubIcon() { return <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current"><path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.14.68-3.8-1.33-3.8-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.68.08-.68 1.13.08 1.73 1.16 1.73 1.16 1 1.72 2.62 1.22 3.26.93.1-.72.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.24 1.16-3.03-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.1 1.16a10.8 10.8 0 0 1 5.64 0c2.15-1.46 3.1-1.16 3.1-1.16.61 1.55.23 2.7.11 2.98.72.79 1.16 1.8 1.16 3.03 0 4.32-2.63 5.28-5.14 5.56.4.35.76 1.04.76 2.1v3.1c0 .3.2.65.78.54A11.25 11.25 0 0 0 12 .75Z"/></svg>; }
function LinkedinIcon() { return <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current"><path d="M5.2 7.2A1.7 1.7 0 1 0 5.2 3.8a1.7 1.7 0 0 0 0 3.4ZM3.7 8.7h3v9.6h-3V8.7Zm4.9 0h2.9v1.3h.04c.4-.76 1.38-1.56 2.84-1.56 3.04 0 3.6 2 3.6 4.6v5.25h-3v-4.65c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.2-1.79 2.46v4.73h-3V8.7Z"/></svg>; }
function WhatsappIcon() { return <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current"><path d="M12 2.2a9.8 9.8 0 0 0-8.46 14.75L2.2 21.8l5-1.3A9.8 9.8 0 1 0 12 2.2Zm0 17.8a8 8 0 0 1-4.07-1.1l-.29-.17-2.97.77.8-2.9-.19-.3A8 8 0 1 1 12 20Zm4.4-5.98c-.24-.12-1.4-.69-1.61-.77-.22-.08-.38-.12-.54.12-.16.24-.62.77-.76.93-.14.16-.28.18-.52.06-1.43-.71-2.36-1.26-3.3-2.85-.25-.43.25-.4.7-1.33.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.4-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.68 2.56 4.07 3.59 1.51.65 2.1.7 2.86.59.46-.07 1.4-.57 1.6-1.12.2-.55.2-1.02.14-1.12-.06-.1-.22-.16-.46-.28Z"/></svg>; }

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(0);
  const [lang, setLang] = useState<Lang>("pt");
  const t = copy[lang];
  const whatsappMessage = lang === "pt" ? "Olá, Joedson! Vi seu portfólio e gostaria de conversar sobre um projeto." : "Hi, Joedson! I saw your portfolio and would like to talk about a project.";
  const whatsappUrl = `https://wa.me/5577991171614?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <main className="noise overflow-hidden">
      <nav className="fixed left-0 right-0 top-0 z-50 border-b border-black/10 bg-cream/85 px-5 py-4 backdrop-blur-md md:px-10">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between">
          <a href="#top" className="text-xl font-bold tracking-[-.08em]">J / STUDIO<span className="text-lime">.</span></a>
          <div className="hidden items-center gap-8 text-[11px] font-bold uppercase tracking-[.17em] md:flex"><a href="#work" className="transition-opacity hover:opacity-50">{lang === "pt" ? "Trabalhos" : "Work"}</a><a href="#about" className="transition-opacity hover:opacity-50">{lang === "pt" ? "Sobre" : "About"}</a><a href="#contact" className="transition-opacity hover:opacity-50">{lang === "pt" ? "Contato" : "Contact"}</a></div>
          <div className="flex items-center gap-5"><div className="flex rounded-full border border-black/20 p-1 text-[10px] font-bold tracking-widest"><button onClick={() => setLang("pt")} className={`rounded-full px-2 py-1 ${lang === "pt" ? "bg-black text-cream" : "text-black/45"}`}>PT</button><button onClick={() => setLang("en")} className={`rounded-full px-2 py-1 ${lang === "en" ? "bg-black text-cream" : "text-black/45"}`}>EN</button></div><button aria-label="Abrir menu" onClick={() => setMenuOpen(!menuOpen)} className="flex h-9 w-9 flex-col items-end justify-center gap-1.5 md:hidden"><span className="h-px w-6 bg-black"/><span className="h-px w-4 bg-black"/></button></div>
        </div>
        {menuOpen && <div className="flex flex-col gap-4 pb-3 pt-6 text-sm font-bold uppercase tracking-widest md:hidden"><a href="#work" onClick={() => setMenuOpen(false)}>{lang === "pt" ? "Trabalhos" : "Work"}</a><a href="#about" onClick={() => setMenuOpen(false)}>{lang === "pt" ? "Sobre" : "About"}</a><a href="#contact" onClick={() => setMenuOpen(false)}>{lang === "pt" ? "Contato" : "Contact"}</a></div>}
      </nav>

      <section id="top" className="relative min-h-screen overflow-hidden bg-[#050817] px-5 pb-14 pt-32 text-cream md:px-10 md:pt-40"><img src="/banner.png" alt="JDEV — Shopify, front-end and digital solutions" className="absolute inset-0 h-full w-full object-cover object-right opacity-45"/><div className="absolute inset-0 bg-gradient-to-r from-[#050817] via-[#050817]/90 to-[#050817]/45"/><div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col justify-between"><div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.25em] text-white/65"><span className="h-2 w-2 rounded-full bg-lime ring-4 ring-lime/30"/>{t.available}</div><div className="mt-24 md:mt-32"><p className="mb-7 max-w-xs text-sm leading-relaxed text-white/65">{t.intro}</p><h1 className="max-w-4xl text-[clamp(3.7rem,8vw,8rem)] font-bold leading-[.86] tracking-[-.09em] text-white">{t.hero}<br/><span className="font-display font-normal italic text-white/75">{t.heroItalic}</span></h1></div><div className="mt-20 flex flex-col justify-between gap-8 border-t border-white/20 pt-5 text-xs md:flex-row md:items-end"><span className="max-w-xs leading-relaxed text-white/60">{t.detail}</span><a href="#work" className="group flex items-center gap-4 font-bold uppercase tracking-[.2em]">{lang === "pt" ? "Ver projetos" : "View work"} <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/60 transition-all group-hover:bg-white group-hover:text-ink">↓</span></a><span className="hidden text-right text-white/50 md:block">Vitória da Conquista — Brasil<br/>UTC -03:00</span></div></div></section>

      <section id="work" className="border-t border-black/10 bg-ink px-5 py-24 text-cream md:px-10 md:py-36"><div className="mx-auto max-w-[1440px]"><div className="mb-16 flex items-end justify-between"><div><p className="mb-5 text-[10px] font-bold uppercase tracking-[.25em] text-lime">01 / {t.work}</p><h2 className="max-w-2xl text-5xl font-bold leading-[.9] tracking-[-.07em]">{lang === "pt" ? "Coisas que" : "Things I"}<br/><span className="font-display font-normal italic text-white/70">{t.workItalic}</span></h2></div><span className="hidden text-xs text-white/40 md:block">{String(activeProject + 1).padStart(2,"0")} / 03</span></div><div className="grid gap-5 md:grid-cols-3">{projects.map((project, index) => <button key={project.title} onClick={() => setActiveProject(index)} className={`group text-left ${index === activeProject ? "md:-translate-y-5" : ""} transition-transform duration-500`}><div className={`relative aspect-[4/5] overflow-hidden ${project.tone}`}><img src={project.image} alt={project.title} className="h-full w-full object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"/><div className="absolute left-4 top-4 text-xs font-bold text-black/60">0{index + 1}</div><div className="absolute bottom-4 right-4 flex h-10 w-10 translate-y-3 items-center justify-center rounded-full bg-lime text-ink opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100">↗</div></div><div className="flex justify-between border-b border-white/20 py-4 text-sm"><span className="font-bold">{project.title}</span><span className="text-right text-white/45">{project.type}</span></div></button>)}</div><div className="mt-20 flex flex-col items-start justify-between gap-8 border-t border-white/15 pt-6 md:flex-row md:items-center"><p className="max-w-md text-2xl leading-tight tracking-tight text-white/80">{lang === "pt" ? "Cada projeto começa com uma pergunta difícil e termina com uma resposta simples." : "Every project starts with a difficult question and ends with a simple answer."}</p><a href={whatsappUrl} target="_blank" rel="noreferrer" className="rounded-full bg-lime px-7 py-4 text-xs font-bold uppercase tracking-[.18em] text-ink transition-transform hover:scale-105">{t.talk} <span className="ml-1 inline-flex align-middle"><WhatsappIcon /></span></a></div><p className="mt-12 text-[10px] uppercase tracking-[.2em] text-white/35">{t.references}</p></div></section>

      <section id="about" className="px-5 py-24 md:px-10 md:py-36"><div className="mx-auto grid max-w-[1440px] gap-14 md:grid-cols-[1fr_1.4fr]"><div><p className="mb-5 text-[10px] font-bold uppercase tracking-[.25em] text-black/50">02 / {t.aboutLabel}</p><div className="relative aspect-square max-w-xs overflow-hidden bg-[#c9d7ca]"><img src="/joe.jpg" alt="Joedson Barbosa" onError={(event) => { event.currentTarget.src = "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=800&q=85"; }} className="h-full w-full object-cover grayscale"/><span className="absolute bottom-4 left-4 bg-lime px-3 py-2 text-[10px] font-bold uppercase tracking-widest">Joedson · front-end</span></div></div><div className="flex flex-col justify-end"><h2 className="max-w-3xl text-4xl font-bold leading-[.95] tracking-[-.06em] md:text-7xl">{t.aboutTitle}<br/><span className="font-display font-normal italic text-black/45">{t.aboutItalic}</span></h2><p className="mt-9 max-w-xl text-lg leading-relaxed text-black/60">{t.aboutText}</p><div className="mt-12 grid grid-cols-2 gap-x-8 gap-y-5 border-t border-black/15 pt-5 text-sm md:grid-cols-4">{services[lang].map((service, i) => <div key={service}><span className="mb-3 block text-[10px] font-bold text-black/40">0{i+1}</span><span className="font-bold leading-tight">{service}</span></div>)}</div></div></div></section>

      <section className="border-t border-black/10 bg-[#ebe7df] px-5 py-20 md:px-10 md:py-28"><div className="mx-auto max-w-[1440px]"><div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end"><div><p className="mb-4 text-[10px] font-bold uppercase tracking-[.25em] text-black/50">04 / {lang === "pt" ? "Mais sites" : "More sites"}</p><h2 className="text-4xl font-bold tracking-[-.06em] md:text-6xl">{lang === "pt" ? "Explore mais" : "Explore more"}<br/><span className="font-display font-normal italic text-black/45">{lang === "pt" ? "experiências." : "experiences."}</span></h2></div><p className="max-w-xs text-sm leading-relaxed text-black/55">{lang === "pt" ? "Uma seleção de lojas, marcas e experiências digitais para conhecer." : "A selection of stores, brands and digital experiences to explore."}</p></div><div className="grid border-t border-black/15 sm:grid-cols-2 lg:grid-cols-3">{moreSites.map(([name, url], index) => <a key={name} href={url} target="_blank" rel="noreferrer" className="group flex items-center justify-between border-b border-black/15 py-4 pr-3 text-sm transition-colors hover:bg-lime"><span><span className="mr-4 text-[10px] text-black/35">{String(index + 1).padStart(2, "0")}</span><span className="font-bold">{name}</span></span><span className="text-black/35 transition-transform group-hover:translate-x-1 group-hover:text-black">↗</span></a>)}</div></div></section>
      <section id="contact" className="bg-lime px-5 py-24 md:px-10 md:py-36"><div className="mx-auto max-w-[1440px]"><p className="mb-12 text-[10px] font-bold uppercase tracking-[.25em]">03 / {t.contactLabel}</p><h2 className="max-w-5xl text-[clamp(3.5rem,9vw,9rem)] font-bold leading-[.82] tracking-[-.09em]">{t.contactTitle}<br/><span className="font-display font-normal italic">{t.contactItalic}</span></h2><div className="mt-16 flex flex-col justify-between gap-10 border-t border-black/20 pt-5 md:flex-row md:items-end"><div><p className="mb-3 text-xs uppercase tracking-widest text-black/55">{t.contactSub}</p><a className="text-lg font-bold underline decoration-1 underline-offset-4 md:text-3xl" href="mailto:joedson.barbosa.7@gmail.com">joedson.barbosa.7@gmail.com</a><a className="mt-3 flex items-center gap-2 text-sm font-bold underline decoration-1 underline-offset-4" href={whatsappUrl} target="_blank" rel="noreferrer"><WhatsappIcon /> WhatsApp: +55 77 99117-1614</a></div><div className="flex items-center gap-4"><a aria-label="Instagram" title="Instagram" href="https://www.instagram.com/joebarbosaa/" target="_blank" rel="noreferrer" className="transition-transform hover:scale-110"><InstagramIcon /></a><a aria-label="LinkedIn" title="LinkedIn" href="https://www.linkedin.com/in/joedson-barbosa/" target="_blank" rel="noreferrer" className="transition-transform hover:scale-110"><LinkedinIcon /></a><a aria-label="GitHub" title="GitHub" href="https://github.com/joedson77" target="_blank" rel="noreferrer" className="transition-transform hover:scale-110"><GithubIcon /></a><a aria-label="WhatsApp" title="WhatsApp" href={whatsappUrl} target="_blank" rel="noreferrer" className="transition-transform hover:scale-110"><WhatsappIcon /></a></div></div></div></section>
      <footer className="flex flex-col justify-between gap-4 bg-ink px-5 py-6 text-[10px] font-bold uppercase tracking-[.2em] text-white/50 md:flex-row md:px-10"><span>J / Studio © 2025</span><span>Feito com intenção.</span><button onClick={() => window.scrollTo({top:0,behavior:"smooth"})} className="text-left text-white transition-colors hover:text-lime md:text-right">{t.back} ↑</button></footer>
    </main>
  );
}
