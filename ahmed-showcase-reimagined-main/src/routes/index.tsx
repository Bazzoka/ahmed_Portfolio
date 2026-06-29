import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  Instagram,
  ExternalLink,
  Sparkles,
  Code2,
  Globe,
  Award,
  Send,
  MapPin,
  ArrowUpRight,
} from "lucide-react";
import ahmedPortrait from "@/assets/ahmed-portrait.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ahmed Mohamed — Full Stack Developer" },
      {
        name: "description",
        content:
          "Portfolio of Ahmed Mohamed Abdelmoghny — Network & Telecom student, full stack developer & tech enthusiast.",
      },
      { property: "og:title", content: "Ahmed Mohamed — Full Stack Developer" },
      {
        property: "og:description",
        content: "Network & Telecom student building modern, end-to-end web products.",
      },
    ],
  }),
  component: Portfolio,
});

const ROLES = [
  "Full Stack Developer",
  "Network & Telecom Student",
  "Tech Enthusiast",
];

const TECH: { icon: string; language: string }[] = [
  { icon: "/tech/html.svg", language: "HTML" },
  { icon: "/tech/css.svg", language: "CSS" },
  { icon: "/tech/javascript.svg", language: "JavaScript" },
  { icon: "/tech/tailwind.svg", language: "Tailwind CSS" },
  { icon: "/tech/reactjs.svg", language: "ReactJS" },
  { icon: "/tech/vite.svg", language: "Vite" },
  { icon: "/tech/nodejs.svg", language: "Node JS" },
  { icon: "/tech/bootstrap.svg", language: "Bootstrap" },
  { icon: "/tech/firebase.svg", language: "Firebase" },
  { icon: "/tech/MUI.svg", language: "Material UI" },
  { icon: "/tech/vercel.svg", language: "Vercel" },
  { icon: "/tech/SweetAlert.svg", language: "SweetAlert2" },
];

const STATS = [
  { icon: Code2, value: "12+", label: "Projects Built", color: "from-emerald-400/30 to-cyan-400/20" },
  { icon: Award, value: "8+", label: "Certifications", color: "from-cyan-400/30 to-sky-400/20" },
  { icon: Globe, value: "3+", label: "Years Coding", color: "from-teal-400/30 to-emerald-400/20" },
];

const PROJECTS = [
  {
    title: "Networking Dashboard",
    desc: "Real-time network monitoring UI with live device health, traffic charts, and alerts.",
    tags: ["React", "Tailwind", "Charts"],
    href: "#",
  },
  {
    title: "Personal Portfolio v5",
    desc: "Animated portfolio with welcome screen, project showcase and contact form.",
    tags: ["React", "Framer Motion", "Vite"],
    href: "#",
  },
  {
    title: "Telecom Toolkit",
    desc: "Set of calculators for IP subnetting, signal strength and bandwidth planning.",
    tags: ["TypeScript", "Web App"],
    href: "#",
  },
  {
    title: "AI Chat Widget",
    desc: "Embeddable AI assistant widget with streaming responses and theming.",
    tags: ["React", "AI", "Stream"],
    href: "#",
  },
];

function Portfolio() {
  const [showIntro, setShowIntro] = useState(true);
  const [introExiting, setIntroExiting] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => {
      setIntroExiting(true);
      const t2 = setTimeout(() => setShowIntro(false), 700);
      return () => clearTimeout(t2);
    }, 2200);
    return () => clearTimeout(t1);
  }, []);

  return (
    <div className="min-h-screen text-foreground">
      {showIntro && <Intro exiting={introExiting} />}
      <Navbar />
      <Hero />
      <About />
      <TechStack />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}

function Intro({ exiting }: { exiting: boolean }) {
  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background transition-opacity duration-700 ${
        exiting ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(at_50%_50%,oklch(0.3_0.06_240/0.18),transparent_60%)]" />
      <div className="relative flex flex-col items-center gap-6 w-full max-w-xs px-6">
        <div className="text-3xl font-display font-bold tracking-tight gradient-text animate-pulse">
          Ahmed.
        </div>
        <div className="w-full h-1 rounded-full bg-muted overflow-hidden">
          <div className="h-full rounded-full bg-gradient-to-r from-primary to-accent animate-intro-progress" />
        </div>
        <p className="text-sm text-muted-foreground animate-intro-fade">
          Building your experience...
        </p>
      </div>
    </div>
  );
}

function TechStack() {
  return (
    <section id="tech" className="py-24 px-5">
      <div className="mx-auto max-w-6xl">
        <SectionHeader eyebrow="Tech Stack" title="Tools I build with" />
        <p className="mt-4 text-center text-muted-foreground max-w-xl mx-auto">
          Technologies I've explored and use to bring ideas to life.
        </p>
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-5">
          {TECH.map((t) => (
            <div
              key={t.language}
              className="group glass rounded-2xl p-6 flex flex-col items-center justify-center gap-3 hover:-translate-y-1 hover:border-primary/40 transition-all duration-300 shadow-lg"
            >
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-primary/60 to-accent/60 rounded-full opacity-0 group-hover:opacity-50 blur transition duration-300" />
                <img
                  src={t.icon}
                  alt={`${t.language} icon`}
                  className="relative h-14 w-14 md:h-16 md:w-16 transition-transform duration-300 group-hover:scale-110"
                  loading="lazy"
                />
              </div>
              <span className="text-sm md:text-base font-semibold text-muted-foreground group-hover:text-foreground transition-colors">
                {t.language}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const links = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#tech", label: "Tech" },
    { href: "#projects", label: "Projects" },
    { href: "#contact", label: "Contact" },
  ];
  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="mx-auto max-w-6xl px-5 py-4">
        <nav className="glass rounded-full px-5 py-3 flex items-center justify-between">
          <a href="#home" className="font-display font-bold tracking-tight">
            <span className="gradient-text text-lg">Ahmed.</span>
          </a>
          <ul className="hidden md:flex items-center gap-7 text-sm">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="hidden md:inline-flex items-center gap-1.5 text-sm font-medium rounded-full bg-primary text-primary-foreground px-4 py-1.5 hover:brightness-110 transition"
          >
            Hire me <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <button
            onClick={() => setOpen((o) => !o)}
            className="md:hidden text-foreground"
            aria-label="Toggle menu"
          >
            <div className="space-y-1.5">
              <span className="block w-6 h-0.5 bg-foreground" />
              <span className="block w-6 h-0.5 bg-foreground" />
              <span className="block w-4 h-0.5 bg-foreground ml-auto" />
            </div>
          </button>
        </nav>
        {open && (
          <div className="md:hidden glass mt-2 rounded-2xl p-4 flex flex-col gap-3 text-sm">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                {l.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}

function Typewriter() {
  const [idx, setIdx] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = ROLES[idx];
    const speed = deleting ? 40 : 90;
    const t = setTimeout(() => {
      if (!deleting) {
        const next = current.slice(0, text.length + 1);
        setText(next);
        if (next === current) {
          setTimeout(() => setDeleting(true), 1600);
        }
      } else {
        const next = current.slice(0, text.length - 1);
        setText(next);
        if (next === "") {
          setDeleting(false);
          setIdx((i) => (i + 1) % ROLES.length);
        }
      }
    }, speed);
    return () => clearTimeout(t);
  }, [text, deleting, idx]);

  return (
    <span className="gradient-text">
      {text}
      <span className="inline-block w-0.5 h-[1em] bg-primary align-middle ml-1 animate-pulse" />
    </span>
  );
}

function Hero() {
  return (
    <section id="home" className="relative pt-32 pb-20 px-5">
      <div className="mx-auto max-w-6xl grid md:grid-cols-2 gap-12 items-center">
        <div className="animate-fade-up">
          <div className="inline-flex items-center gap-2 glass rounded-full px-3 py-1.5 text-xs font-medium">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <span className="gradient-text">Available for opportunities</span>
          </div>
          <h1 className="mt-6 text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05]">
            Hi, I'm <br />
            <span className="gradient-text">Ahmed Mohamed</span>
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-md">
            I'm a <Typewriter /> who builds clean, performant interfaces and end-to-end web solutions.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {TECH.slice(0, 5).map((t) => (
              <span
                key={t.language}
                className="px-3 py-1 rounded-full text-xs glass text-muted-foreground"
              >
                {t.language}
              </span>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-primary text-primary-foreground px-5 py-3 font-medium hover:brightness-110 transition shadow-lg shadow-primary/20"
            >
              View Projects <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl glass px-5 py-3 font-medium hover:bg-card transition"
            >
              Contact <Send className="w-4 h-4" />
            </a>
          </div>
          <div className="mt-8 flex gap-3">
            {[
              { Icon: Github, href: "https://github.com" },
              { Icon: Linkedin, href: "https://linkedin.com" },
              { Icon: Instagram, href: "https://instagram.com" },
              { Icon: Mail, href: "mailto:ahmedmoghny212@gmail.com" },
            ].map(({ Icon, href }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="glass rounded-xl p-2.5 text-muted-foreground hover:text-primary transition"
              >
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>

        <div className="relative flex justify-center md:justify-end animate-fade-up">
          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-primary/20 to-accent/10 blur-2xl opacity-70" />
            <div className="relative w-72 h-80 sm:w-80 sm:h-96 rounded-3xl overflow-hidden border border-border ring-1 ring-white/5 shadow-2xl shadow-black/40">
              <img
                src={ahmedPortrait}
                alt="Ahmed Mohamed Abdelmoghny"
                className="w-full h-full object-cover grayscale-[0.15]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-4 -left-4 glass rounded-xl px-3.5 py-2 flex items-center gap-2 shadow-xl">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-xs font-medium">Open to work</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-24 px-5">
      <div className="mx-auto max-w-6xl">
        <SectionHeader eyebrow="About Me" title="A bit about my journey" />
        <div className="mt-12 grid lg:grid-cols-2 gap-10 items-start">
          <div className="space-y-5 text-muted-foreground leading-relaxed">
            <p>
              I'm <span className="text-foreground font-medium">Ahmed Mohamed Abdelmoghny</span>, a Network & Telecom student based in Egypt with a deep passion for building end-to-end web products.
            </p>
            <p>
              I love bridging the worlds of networking and software — designing interfaces that feel as solid as the systems underneath them. Whether it's a dashboard, a tool, or a portfolio, I focus on clarity, performance and detail.
            </p>
            <p>
              Outside of code I'm constantly learning — exploring new frameworks, reading about protocols, and shipping small projects to keep my craft sharp.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {STATS.map(({ icon: Icon, value, label, color }) => (
              <div
                key={label}
                className="relative glass rounded-2xl p-6 overflow-hidden"
              >
                <div
                  className={`absolute inset-0 -z-10 bg-gradient-to-br ${color} opacity-50`}
                />
                <Icon className="w-7 h-7 text-primary" />
                <div className="mt-4 text-3xl font-bold gradient-text">
                  {value}
                </div>
                <div className="text-sm text-muted-foreground mt-1">
                  {label}
                </div>
              </div>
            ))}
            <div className="relative glass rounded-2xl p-6 sm:col-span-2">
              <MapPin className="w-7 h-7 text-primary" />
              <div className="mt-3 font-semibold">Based in Egypt</div>
              <div className="text-sm text-muted-foreground">
                Open to remote opportunities worldwide.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="py-24 px-5">
      <div className="mx-auto max-w-6xl">
        <SectionHeader eyebrow="Portfolio" title="Selected projects" />
        <div className="mt-12 grid md:grid-cols-2 gap-5">
          {PROJECTS.map((p) => (
            <a
              key={p.title}
              href={p.href}
              className="group glass rounded-2xl p-6 hover:border-primary/40 transition-all hover:-translate-y-1 duration-300"
            >
              <div className="flex items-start justify-between">
                <h3 className="text-xl font-semibold group-hover:gradient-text transition">
                  {p.title}
                </h3>
                <ExternalLink className="w-5 h-5 text-muted-foreground group-hover:text-primary transition" />
              </div>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                {p.desc}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-2.5 py-1 rounded-full bg-muted text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="py-24 px-5">
      <div className="mx-auto max-w-6xl">
        <SectionHeader eyebrow="Get in touch" title="Let's build something" />
        <div className="mt-12 grid lg:grid-cols-2 gap-8">
          <div className="space-y-4">
            <ContactItem
              icon={Mail}
              label="Email"
              value="ahmedmoghny212@gmail.com"
              href="mailto:ahmedmoghny212@gmail.com"
            />
            <ContactItem
              icon={Phone}
              label="Phone"
              value="+20 122 632 8419"
              href="tel:+201226328419"
            />
            <ContactItem
              icon={MapPin}
              label="Location"
              value="Egypt"
            />
            <div className="glass rounded-2xl p-6">
              <div className="text-sm text-muted-foreground">Connect</div>
              <div className="mt-3 flex gap-3">
                {[
                  { Icon: Github, href: "https://github.com" },
                  { Icon: Linkedin, href: "https://linkedin.com" },
                  { Icon: Instagram, href: "https://instagram.com" },
                ].map(({ Icon, href }) => (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl p-2.5 bg-muted text-muted-foreground hover:text-primary hover:bg-card transition"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              const data = new FormData(e.currentTarget);
              const subject = encodeURIComponent(
                `Portfolio message from ${data.get("name")}`,
              );
              const body = encodeURIComponent(
                `${data.get("message")}\n\n— ${data.get("name")} (${data.get("email")})`,
              );
              window.location.href = `mailto:ahmedmoghny212@gmail.com?subject=${subject}&body=${body}`;
              setSent(true);
            }}
            className="glass rounded-2xl p-6 space-y-4"
          >
            <Field name="name" label="Your name" placeholder="Jane Doe" />
            <Field name="email" type="email" label="Email" placeholder="you@example.com" />
            <Field name="message" label="Message" placeholder="Tell me about your project…" textarea />
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-primary text-primary-foreground px-5 py-3 font-medium hover:brightness-110 transition shadow-lg shadow-primary/20"
            >
              {sent ? "Opening your mail app…" : "Send Message"}
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({
  name,
  label,
  placeholder,
  type = "text",
  textarea = false,
}: {
  name: string;
  label: string;
  placeholder?: string;
  type?: string;
  textarea?: boolean;
}) {
  const cls =
    "w-full rounded-xl bg-input border border-border px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 transition";
  return (
    <label className="block">
      <span className="text-xs text-muted-foreground uppercase tracking-wider">
        {label}
      </span>
      <div className="mt-1.5">
        {textarea ? (
          <textarea name={name} required placeholder={placeholder} rows={5} className={cls} />
        ) : (
          <input name={name} type={type} required placeholder={placeholder} className={cls} />
        )}
      </div>
    </label>
  );
}

function ContactItem({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof Mail;
  label: string;
  value: string;
  href?: string;
}) {
  const inner = (
    <div className="glass rounded-2xl p-5 flex items-center gap-4 hover:border-primary/40 transition">
      <div className="w-11 h-11 rounded-xl bg-primary/15 text-primary flex items-center justify-center">
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <div className="text-xs text-muted-foreground uppercase tracking-wider">
          {label}
        </div>
        <div className="font-medium">{value}</div>
      </div>
    </div>
  );
  return href ? <a href={href}>{inner}</a> : inner;
}

function SectionHeader({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="text-center">
      <div className="inline-flex items-center gap-2 glass rounded-full px-3 py-1 text-xs">
        <Sparkles className="w-3.5 h-3.5 text-primary" />
        <span className="gradient-text font-medium">{eyebrow}</span>
      </div>
      <h2 className="mt-4 text-4xl sm:text-5xl font-bold">{title}</h2>
    </div>
  );
}

function Footer() {
  return (
    <footer className="py-10 px-5 border-t border-border mt-10">
      <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-muted-foreground">
        <div>
          © {new Date().getFullYear()}{" "}
          <span className="gradient-text font-semibold">
            Ahmed Mohamed Abdelmoghny
          </span>
          . All rights reserved.
        </div>
        <div>Crafted with care.</div>
      </div>
    </footer>
  );
}
