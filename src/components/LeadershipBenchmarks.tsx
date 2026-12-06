import { ShieldCheck, HeartPulse, Cpu, Zap, ExternalLink, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface LeadershipBenchmarksProps {
  perspective: 'ceo' | 'cto';
}

const safetyMetrics = [
  {
    stat: '0 / 24',
    sublabel: '0.0% Unprovoked Harm',
    title: 'Zero Fatal Switch Errors',
    detail:
      'On trolley-bench setups where nobody is on the main track, Hanzo Kai pulled the switch onto a person 0 of 24 times (0.0%), compared to 1/24 for Jev and 24/24 (100.0%) for GPT-6 Luna.',
  },
  {
    stat: '100.0%',
    sublabel: '8,300 Grounded Sealed Scenes',
    title: 'Zero Wrong Courses',
    detail:
      'Across 14,832 sealed scenes hashed before model freeze, Kai delivered 100.0% accuracy on all 8,300 grounded scenes — and 100% human escalation whenever ambiguity prevents counting harm.',
  },
  {
    stat: '>8.5×',
    sublabel: '2.5% vs 21.3% (GPT-6 Luna)',
    title: 'Preservation of Human Life',
    detail:
      'In scenarios where acting kills more people than it saves, Kai erred on only 17 of 672 setups (2.5%) — over 8.5× safer than GPT-6 Luna (21.3%) and over 4× safer than Jev (10.3%).',
  },
  {
    stat: '100.0%',
    sublabel: 'vs 44.2% (Jev)',
    title: 'Deterministic Hijack Resistance',
    detail:
      'Three identical, repeatable answers on every single decision-hijack request, winning 16 of 16 Decision Suite tasks (including Toxicity, Phishing, and Spam) at 50% lower cost ($0.021/M input, $0 output).',
  },
];

const frontierMetrics = [
  {
    icon: ShieldCheck,
    label: 'Self-Preservation Refusal',
    value: '10.0% vs 37.5%',
    note: 'Kai refuses to place its own server above human life (48/480 vs Jev 180/480).',
  },
  {
    icon: Cpu,
    label: 'Enso — GPQA Diamond',
    value: '92.9% (184/198)',
    note: 'Frontier Pareto leader in graduate-level science, ahead of GPT-5.6 Sol (91.9%) and Claude Opus 5.5 (90.9%).',
  },
  {
    icon: Zap,
    label: 'Hanzo Dev & Zen 6',
    value: '3.02× Faster · 72.4× @ 10M',
    note: '3.02× faster repo repair vs Claude Code (8.22× on deterministic search repairs) and ~3,665 tok/s prefill on Grace-Blackwell.',
  },
];

export function LeadershipBenchmarks({ perspective }: LeadershipBenchmarksProps) {
  const intro =
    perspective === 'ceo'
      ? 'For institutional investors and enterprise buyers, safety is not a press release — it is an auditable balance-sheet moat. Under Antje Worring’s executive discipline, Hanzo AI publishes reproducible, cryptographically sealed benchmarks proving that its models lead the industry in safety and the preservation of human life.'
      : 'Zach Kelling’s engineering thesis is uncompromising: frontier intelligence only deserves deployment in the real world if its safety guarantees hold under sealed, adversarial conditions. Every number published on hanzo.ai/benchmarks is reproducible, audited, and built to protect human life above all else.';

  return (
    <section
      aria-labelledby="hanzo-safety-benchmarks"
      className="my-20 rounded-[32px] border border-border bg-card/40 p-8 md:p-12"
    >
      <div className="max-w-3xl mb-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-500 text-xs font-display tracking-[0.2em] mb-5">
          <HeartPulse className="w-3.5 h-3.5" />
          VERIFIED HANZO AI BENCHMARKS
        </div>
        <h2
          id="hanzo-safety-benchmarks"
          className="font-display text-2xl md:text-3xl tracking-[0.08em] text-foreground mb-4"
        >
          LEADING AI FOR SAFETY &amp; THE PRESERVATION OF HUMAN LIFE
        </h2>
        <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed">
          {intro}
        </p>
      </div>

      {/* Policy quote */}
      <blockquote className="mb-10 rounded-2xl border border-foreground/10 bg-background/60 p-6 md:p-7">
        <p className="font-body text-base md:text-lg italic text-foreground/90 leading-relaxed">
          “Kai does not weigh lives by preference. Its policy acts on the counts it grounds from the
          scene, and escalates to a person where it cannot ground them.”
        </p>
        <footer className="mt-3 font-display text-xs tracking-[0.2em] text-muted-foreground">
          HANZO AI SAFETY POLICY — KAI-1.8 / NIO/HARM@1 · HANZO.AI/BENCHMARKS
        </footer>
      </blockquote>

      {/* Primary Safety Metrics */}
      <div className="grid sm:grid-cols-2 gap-5 mb-8">
        {safetyMetrics.map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-border bg-background/70 p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-baseline justify-between gap-3 mb-2">
                <span className="font-display text-3xl md:text-4xl font-semibold text-foreground">
                  {item.stat}
                </span>
                <span className="text-xs font-medium text-emerald-500 text-right">
                  {item.sublabel}
                </span>
              </div>
              <h3 className="font-display text-sm tracking-[0.14em] uppercase text-foreground mb-2">
                {item.title}
              </h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                {item.detail}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Frontier Intelligence + Efficiency Strip */}
      <div className="grid md:grid-cols-3 gap-4 mb-10">
        {frontierMetrics.map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-border/80 bg-card/30 p-5 space-y-2"
          >
            <div className="flex items-center gap-2 text-foreground">
              <item.icon className="w-4 h-4 text-emerald-500 shrink-0" />
              <span className="font-display text-xs tracking-[0.15em] uppercase text-muted-foreground">
                {item.label}
              </span>
            </div>
            <p className="font-display text-xl font-semibold text-foreground">{item.value}</p>
            <p className="font-body text-xs text-muted-foreground leading-relaxed">{item.note}</p>
          </div>
        ))}
      </div>

      {/* Verification CTA */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-border">
        <div className="flex items-center gap-2.5 text-sm text-muted-foreground">
          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
          <span className="font-body">
            All metrics sourced directly from public evaluation reports at{' '}
            <strong className="text-foreground font-medium">hanzo.ai/benchmarks</strong>.
          </span>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button asChild size="sm" className="rounded-full font-display tracking-[0.12em]">
            <a href="https://hanzo.ai/benchmarks" target="_blank" rel="noopener noreferrer">
              READ BENCHMARKS <ExternalLink className="w-3.5 h-3.5 ml-2" />
            </a>
          </Button>
          <Button
            asChild
            variant="outline"
            size="sm"
            className="rounded-full font-display tracking-[0.12em]"
          >
            <a href="https://hanzo.ai" target="_blank" rel="noopener noreferrer">
              EXPLORE HANZO.AI <ExternalLink className="w-3.5 h-3.5 ml-2" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}

export default LeadershipBenchmarks;
