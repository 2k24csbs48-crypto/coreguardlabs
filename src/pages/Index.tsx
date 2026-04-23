import { lazy, Suspense, useEffect, useState } from "react";
import { ShieldCheck, Activity, AlertTriangle, LayoutDashboard, LogIn, FileText, ArrowRight } from "lucide-react";
import Particles from "@/components/Particles";
import CursorGlow from "@/components/CursorGlow";
import RequestDemo from "@/components/RequestDemo";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Button } from "@/components/ui/button";

const Monitor3D = lazy(() => import("@/components/Monitor3D"));

const problems = [
  { title: "No Accountability", desc: "Labs lack a way to track who used which machine and when." },
  { title: "Improper Shutdowns", desc: "Forced power-offs damage hardware and corrupt system files over time." },
  { title: "Zero Usage Tracking", desc: "No record of session duration, login activity or system health." },
];

const solutions = [
  { icon: LogIn, title: "Login-Based Access", desc: "Every session tied to a verified student or staff identity." },
  { icon: Activity, title: "Real-Time Monitoring", desc: "Live status of every PC across the lab network." },
  { icon: AlertTriangle, title: "Shutdown Detection", desc: "Instantly flags improper or forced power-offs." },
  { icon: LayoutDashboard, title: "Central Dashboard", desc: "Unified view for admins to audit and act." },
];

const steps = [
  { icon: LogIn, label: "Login", desc: "User authenticates on the lab PC" },
  { icon: Activity, label: "Monitor", desc: "Agent reports status in real time" },
  { icon: AlertTriangle, label: "Detect", desc: "Improper shutdowns are flagged" },
  { icon: FileText, label: "Log", desc: "Sessions & events stored securely" },
  { icon: LayoutDashboard, label: "Dashboard", desc: "Admin reviews & takes action" },
];

const Index = () => {
  useScrollReveal();
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <CursorGlow />
      {/* Nav */}
      <header className="fixed top-0 z-50 w-full">
        <div className="container flex h-16 items-center justify-between">
          <a href="#top" className="flex items-center gap-2 font-display text-lg font-bold">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-primary to-primary-glow shadow-[0_0_20px_hsl(var(--primary)/0.6)]">
              <ShieldCheck className="h-4 w-4 text-primary-foreground" />
            </span>
            <span className="text-gradient">CoreGuard</span>
          </a>
          <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
            <a href="#problem" className="transition-colors hover:text-foreground">Problem</a>
            <a href="#solution" className="transition-colors hover:text-foreground">Solution</a>
            <a href="#how" className="transition-colors hover:text-foreground">How it Works</a>
            <a href="#status" className="transition-colors hover:text-foreground">Status</a>
            <a href="#demo" className="transition-colors hover:text-foreground">Contact</a>
          </nav>
          <Button asChild size="sm" className="btn-glow border-0 text-primary-foreground">
            <a href="#demo">Request Demo</a>
          </Button>
        </div>
      </header>

      {/* HERO */}
      <section id="top" className="relative flex min-h-screen items-center pt-20">
        <div className="absolute inset-0 grid-bg" aria-hidden />
        <Particles />

        <div className="container relative z-10 grid items-center gap-10 lg:grid-cols-2">
          <div
            className="animate-fade-in-up"
            style={{ transform: `translateY(${scrollY * 0.15}px)` }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-medium text-primary-glow backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              Prototype v0.9 — Live Lab Testing
            </div>

            <h1 className="font-display text-7xl font-extrabold leading-[0.95] tracking-tighter md:text-8xl lg:text-[9rem]">
              <span className="text-gradient glow-text">Core</span>
              <span className="text-foreground">Guard</span>
            </h1>

            <p className="mt-6 max-w-xl text-xl text-muted-foreground md:text-2xl">
              Lab PC Monitoring &amp; Improper Shutdown Detection System
            </p>
            <p className="mt-3 font-mono text-sm text-primary-glow/80">
              // Built for real college lab environments
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Button size="lg" className="btn-glow border-0 text-primary-foreground">
                Explore the System <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" className="border-primary/30 bg-transparent backdrop-blur hover:bg-primary/10 hover:text-foreground">
                View Documentation
              </Button>
            </div>

            <div className="mt-14 grid max-w-md grid-cols-3 gap-6">
              {[
                { v: "24/7", l: "Monitoring" },
                { v: "<2s", l: "Detection" },
                { v: "100%", l: "Audit Trail" },
              ].map((s) => (
                <div key={s.l}>
                  <div className="font-display text-2xl font-bold text-gradient">{s.v}</div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative h-[420px] md:h-[560px] lg:h-[640px]">
            <Suspense
              fallback={
                <div className="flex h-full w-full items-center justify-center">
                  <div className="h-40 w-40 animate-pulse-glow rounded-full bg-primary/20" />
                </div>
              }
            >
              <Monitor3D />
            </Suspense>
          </div>
        </div>

        {/* scroll cue */}
        <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 md:block">
          <div className="flex h-10 w-6 items-start justify-center rounded-full border border-primary/40 p-1.5">
            <div className="h-2 w-1 animate-bounce rounded-full bg-primary-glow" />
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <section id="problem" className="container py-32">
        <div className="scroll-fade mb-16 max-w-2xl">
          <div className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-primary-glow">01 — Problem</div>
          <h2 className="font-display text-4xl font-bold md:text-5xl">
            College labs run blind.
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            The systems students use every day have no oversight, no usage logs, and no way to catch the misuse silently degrading them.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {problems.map((p, i) => (
            <div key={p.title} className="scroll-fade glass-card" style={{ transitionDelay: `${i * 100}ms` }}>
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-destructive/15 text-destructive">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <h3 className="mb-2 font-display text-xl font-semibold">{p.title}</h3>
              <p className="text-sm text-muted-foreground">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SOLUTION */}
      <section id="solution" className="relative py-32">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
        <div className="container">
          <div className="scroll-fade mb-16 max-w-2xl">
            <div className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-primary-glow">02 — Solution</div>
            <h2 className="font-display text-4xl font-bold md:text-5xl">
              One system. <span className="text-gradient">Total visibility.</span>
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              CoreGuard sits silently on every lab machine and gives administrators a single, real-time pane of glass.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {solutions.map((s, i) => (
              <div key={s.title} className="scroll-fade glass-card group" style={{ transitionDelay: `${i * 80}ms` }}>
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary-glow shadow-[0_0_25px_hsl(var(--primary)/0.5)] transition-transform duration-500 group-hover:scale-110">
                  <s.icon className="h-5 w-5 text-primary-foreground" />
                </div>
                <h3 className="mb-2 font-display text-lg font-semibold">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="container py-32">
        <div className="scroll-fade mb-20 max-w-2xl">
          <div className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-primary-glow">03 — How it Works</div>
          <h2 className="font-display text-4xl font-bold md:text-5xl">A clean, five-step flow.</h2>
        </div>

        <div className="relative">
          {/* connecting line */}
          <div className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent lg:block" />
          <div className="grid gap-8 lg:grid-cols-5">
            {steps.map((step, i) => (
              <div key={step.label} className="scroll-fade relative text-center" style={{ transitionDelay: `${i * 120}ms` }}>
                <div className="relative mx-auto mb-5 grid h-14 w-14 place-items-center rounded-2xl glass animate-pulse-glow">
                  <step.icon className="h-6 w-6 text-primary-glow" />
                  <span className="absolute -top-2 -right-2 grid h-6 w-6 place-items-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                    {i + 1}
                  </span>
                </div>
                <h3 className="font-display text-lg font-semibold">{step.label}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATUS */}
      <section id="status" className="container py-32">
        <div className="scroll-fade glass relative overflow-hidden rounded-3xl p-10 md:p-16">
          <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-primary/30 blur-3xl" aria-hidden />
          <div className="absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-primary-glow/20 blur-3xl" aria-hidden />

          <div className="relative grid items-center gap-10 md:grid-cols-2">
            <div>
              <div className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-primary-glow">04 — Status</div>
              <h2 className="font-display text-4xl font-bold md:text-5xl">
                <span className="text-gradient">Prototype Stage.</span>
                <br />Live in real labs.
              </h2>
              <p className="mt-5 text-lg text-muted-foreground">
                CoreGuard is currently being tested across active college lab environments — collecting real-world signals to harden the platform for production.
              </p>
            </div>

            <div className="space-y-4">
              {[
                { label: "Core Agent", status: "Stable", color: "primary" },
                { label: "Dashboard", status: "Beta", color: "primary-glow" },
                { label: "Real Lab Testing", status: "In Progress", color: "primary" },
                { label: "Public Release", status: "Q3 2026", color: "muted" },
              ].map((row) => (
                <div key={row.label} className="flex items-center justify-between rounded-xl border border-border/50 bg-card/40 px-5 py-4 backdrop-blur transition-colors hover:border-primary/40">
                  <span className="font-medium">{row.label}</span>
                  <span className="flex items-center gap-2 font-mono text-sm">
                    <span className={`h-2 w-2 rounded-full ${row.color === 'muted' ? 'bg-muted-foreground' : 'bg-primary shadow-[0_0_10px_hsl(var(--primary))]'}`} />
                    <span className={row.color === 'muted' ? 'text-muted-foreground' : 'text-primary-glow'}>{row.status}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* REQUEST DEMO */}
      <RequestDemo />

      {/* Footer */}
      <footer className="border-t border-border/40 py-10">
        <div className="container flex flex-col items-center justify-between gap-4 text-sm text-muted-foreground md:flex-row">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-primary-glow" />
            <span>CoreGuard © 2026</span>
          </div>
          <div className="font-mono text-xs">v0.9.0 — prototype</div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
