import { useState } from "react";
import { Mail, Send, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

const RequestDemo = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", institution: "", message: "" });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.institution) return;
    toast.success("Request received. We will contact you soon.");
    setSubmitted(true);
  };

  return (
    <section id="demo" className="container py-32">
      <div className="scroll-fade mx-auto max-w-3xl">
        <div className="mb-10 text-center">
          <div className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-primary-glow">05 — Get Started</div>
          <h2 className="font-display text-4xl font-bold md:text-6xl">
            Request a <span className="text-gradient">Demo</span>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-muted-foreground">
            See CoreGuard live in your lab environment. Tell us about your setup.
          </p>
        </div>

        <div className="glass relative overflow-hidden rounded-3xl p-8 md:p-12">
          <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-primary/30 blur-3xl" aria-hidden />
          <div className="absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-primary-glow/20 blur-3xl" aria-hidden />

          {submitted ? (
            <div className="relative flex flex-col items-center py-10 text-center">
              <div className="mb-5 grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-primary to-primary-glow shadow-[0_0_40px_hsl(var(--primary)/0.7)]">
                <CheckCircle2 className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="font-display text-2xl font-bold">Request received.</h3>
              <p className="mt-2 text-muted-foreground">We will contact you soon.</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="relative space-y-5">
              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block font-mono text-xs uppercase tracking-wider text-muted-foreground">Name</label>
                  <Input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Jane Doe"
                    className="h-12 border-border/60 bg-card/40 backdrop-blur focus-visible:border-primary focus-visible:ring-primary/40"
                  />
                </div>
                <div>
                  <label className="mb-2 block font-mono text-xs uppercase tracking-wider text-muted-foreground">Email</label>
                  <Input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@college.edu"
                    className="h-12 border-border/60 bg-card/40 backdrop-blur focus-visible:border-primary focus-visible:ring-primary/40"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  Institution / College
                </label>
                <Input
                  required
                  value={form.institution}
                  onChange={(e) => setForm({ ...form, institution: e.target.value })}
                  placeholder="Your college name"
                  className="h-12 border-border/60 bg-card/40 backdrop-blur focus-visible:border-primary focus-visible:ring-primary/40"
                />
              </div>

              <div>
                <label className="mb-2 block font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  Message <span className="lowercase opacity-60">(optional)</span>
                </label>
                <Textarea
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us about your lab setup..."
                  className="border-border/60 bg-card/40 backdrop-blur focus-visible:border-primary focus-visible:ring-primary/40"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="btn-glow w-full border-0 text-primary-foreground md:w-auto"
              >
                Request Demo <Send className="ml-2 h-4 w-4" />
              </Button>
            </form>
          )}

          <div className="relative mt-10 flex items-center justify-center gap-2 border-t border-border/40 pt-6 text-sm text-muted-foreground">
            <Mail className="h-4 w-4 text-primary-glow" />
            <a
              href="mailto:coreguardlabs@gmail.com"
              className="font-mono transition-colors hover:text-primary-glow"
            >
              coreguardlabs@gmail.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RequestDemo;
