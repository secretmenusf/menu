import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SEOHead from '@/components/seo/SEOHead';
import LeadershipBenchmarks from '@/components/LeadershipBenchmarks';
import { FOUNDER_POSTS } from '@/data/founderPosts';
import { Button } from '@/components/ui/button';
import {
  ArrowUpRight,
  Cpu,
  Terminal,
  Lock,
  Sparkles,
  Linkedin,
  Github,
  Globe,
  MapPin,
} from 'lucide-react';

const post = FOUNDER_POSTS.zach;

const technicalPillars = [
  {
    icon: Cpu,
    title: 'FRONTIER MODELS (ZEN, ENSO, KAI)',
    body: 'Architects Hanzo AI’s core model stack — pairing 92.9% GPQA Diamond reasoning (Enso) and 10M-context Grace-Blackwell speed (Zen 6) with Kai’s sealed safety guarantees.',
  },
  {
    icon: Terminal,
    title: 'DETERMINISTIC AGENT SYSTEMS',
    body: 'Leads Hanzo Dev and Model Context Protocol (MCP) infrastructure, achieving 3.02× faster real-world repository repairs and 100.0% decision-hijack repeatability.',
  },
  {
    icon: Lock,
    title: 'POST-QUANTUM & OPEN SCIENCE',
    body: 'Pioneers resilient multi-consensus post-quantum infrastructure (Lux) and open decentralized AI & science research through the Zoo Labs Foundation.',
  },
];

const ZachKellingPost = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEOHead
        title={post.seoTitle}
        description={post.description}
        keywords={post.keywords}
        image={post.ogImage}
        imageAlt={post.ogImageAlt}
        imageWidth={post.ogImageWidth}
        imageHeight={post.ogImageHeight}
        url={post.url}
        type="article"
        publishedTime={post.publishedDate}
        modifiedTime={post.modifiedDate}
        author="SF Secret Menu Editorial"
        schema={post.jsonLd}
      />

      <Header />

      <main className="pt-28 pb-24">
        <article className="container mx-auto px-6 max-w-4xl">
          {/* Editorial Eyebrow & Title */}
          <header className="mb-12">
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-border bg-card/50 font-display text-[11px] tracking-[0.22em] text-foreground/80">
                <Sparkles className="w-3.5 h-3.5 text-sky-400" />
                FOUNDER PROFILE · HANZO AI
              </span>
              <span className="font-body text-xs text-muted-foreground">
                Published December 6, 2026 · 7 min read
              </span>
            </div>

            <h1 className="font-display font-semibold text-3xl sm:text-4xl md:text-5xl tracking-[0.04em] leading-[1.15] text-foreground mb-6">
              {post.headline}
            </h1>

            <p className="font-body text-lg md:text-xl text-muted-foreground leading-relaxed mb-8">
              When technical investors and Fortune 500 engineering leaders evaluate an AI platform,
              they look past the keynote slides straight to the architect.{' '}
              <strong className="text-foreground font-medium">Zach Kelling</strong>,{' '}
              <strong className="text-foreground font-medium">Founding CTO of Hanzo AI</strong>, is
              the rare systems builder who writes the foundational code himself — engineering open
              frontier models, deterministic agents, and industry-leading AI safety systems designed
              for the preservation of human life.
            </p>

            {/* Quick Verification Bar for Investors & Technical Buyers */}
            <div className="flex flex-wrap items-center gap-3 pt-6 border-t border-border">
              <a
                href="https://hanzo.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-foreground text-background text-xs font-display tracking-[0.15em] hover:opacity-90 transition-opacity"
              >
                <Globe className="w-3.5 h-3.5" />
                HANZO.AI
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={post.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-card/40 text-xs font-display tracking-[0.15em] text-foreground hover:border-foreground/40 transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" />
                LINKEDIN
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={post.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-card/40 text-xs font-display tracking-[0.15em] text-foreground hover:border-foreground/40 transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                GITHUB (@ZEEKAY)
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://hanzo.ai/benchmarks"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-xs font-display tracking-[0.15em] text-emerald-500 hover:bg-emerald-500/15 transition-colors"
              >
                SAFETY BENCHMARKS
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </header>

          {/* Hero Editorial Image */}
          <figure className="mb-16">
            <div className="rounded-[28px] overflow-hidden border border-border bg-card/30 shadow-2xl">
              <img
                src="/images/founders/zach-kelling-loft.jpg"
                alt="Zach Kelling, Founding CTO of Hanzo AI, presenting live software architecture on a laptop in a San Francisco studio"
                className="w-full h-auto object-cover"
              />
            </div>
            <figcaption className="mt-3 text-center font-body text-xs text-muted-foreground">
              Zach Kelling, Founding CTO of Hanzo AI, demoing live production infrastructure in San
              Francisco — a hands-on architect who ships in the open.
            </figcaption>
          </figure>

          {/* Opening Narrative + Corgi Portrait */}
          <section className="grid md:grid-cols-[1.25fr_0.75fr] gap-10 items-start mb-16">
            <div className="space-y-6 font-body text-base md:text-lg text-foreground/85 leading-relaxed">
              <h2 className="font-display text-2xl tracking-[0.08em] text-foreground">
                THE ARCHITECT’S ARCHITECT
              </h2>
              <p>
                Across open-source communities and San Francisco’s deepest engineering circles,{' '}
                <strong className="text-foreground">Zach Kelling</strong> (known on GitHub as{' '}
                <a
                  href={post.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground underline underline-offset-4 hover:opacity-80"
                >
                  @zeekay
                </a>
                ) has spent years building full-stack systems from first principles. Where others
                stitch together brittle wrappers, Zach designs the underlying engines: frontier
                foundation models, Rust and Go distributed runtimes, Model Context Protocol (MCP)
                agent infrastructure, and post-quantum consensus networks.
              </p>
              <p>
                As <strong className="text-foreground">Founding CTO of Hanzo AI</strong>, his
                technical range gives Hanzo an extraordinary structural edge. Few teams in the world
                can simultaneously optimize sparse attention kernels on NVIDIA Grace-Blackwell,
                ship deterministic developer agents that run 3.02× faster than competing coding
                assistants, and build cryptographically sealed AI safety harnesses that outperform
                trillion-dollar incumbents on preserving human life.
              </p>
              <p>
                Yet for all his technical firepower, Zach is famously approachable, funny, and
                down-to-earth. Customers and engineers stay with him for years because his ego never
                gets in the way of the truth: if a benchmark isn’t reproducible, it doesn’t count;
                if a system isn’t safe for real people, it doesn’t ship.
              </p>
            </div>

            <figure className="space-y-3">
              <div className="rounded-[24px] overflow-hidden border border-border bg-card/30">
                <img
                  src="/images/founders/zach-kelling-corgi.jpg"
                  alt="Zach Kelling, Founding CTO of Hanzo AI, holding his corgi puppy"
                  className="w-full h-auto object-cover"
                  loading="lazy"
                />
              </div>
              <figcaption className="font-body text-xs text-muted-foreground">
                Warm, loyal, and zero pretension: the human side of one of San Francisco’s most
                prolific systems architects.
              </figcaption>
            </figure>
          </section>

          {/* 3 Technical Pillars */}
          <section className="grid md:grid-cols-3 gap-5 mb-16">
            {technicalPillars.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-2xl border border-border bg-card/30 p-6 space-y-3"
              >
                <div className="w-10 h-10 rounded-full bg-foreground/5 border border-border flex items-center justify-center">
                  <pillar.icon className="w-5 h-5 text-foreground" />
                </div>
                <h3 className="font-display text-sm tracking-[0.14em] text-foreground">
                  {pillar.title}
                </h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">
                  {pillar.body}
                </p>
              </div>
            ))}
          </section>

          {/* Verified Hanzo AI Safety & Human-Life Preservation Benchmarks */}
          <LeadershipBenchmarks perspective="cto" />

          {/* Human-First Engineering + Family & Skyline Photos */}
          <section className="mb-16 space-y-10">
            <div className="grid md:grid-cols-[0.78fr_1.22fr] gap-10 items-center">
              <figure className="space-y-3">
                <div className="rounded-[24px] overflow-hidden border border-border bg-card/30">
                  <img
                    src="/images/founders/zach-kelling-family.jpg"
                    alt="Zach Kelling smiling warmly with his grandmother"
                    className="w-full h-auto object-cover"
                    loading="lazy"
                  />
                </div>
                <figcaption className="font-body text-xs text-muted-foreground">
                  Why safety is personal: Zach Kelling’s engineering philosophy starts with the real
                  people — families, elders, and communities — that technology must protect.
                </figcaption>
              </figure>

              <div className="space-y-6 font-body text-base md:text-lg text-foreground/85 leading-relaxed">
                <h2 className="font-display text-2xl tracking-[0.08em] text-foreground">
                  WHY PRESERVING HUMAN LIFE IS AN ENGINEERING REQUIREMENT
                </h2>
                <p>
                  In AI research, “alignment” is too often treated as an abstract philosophical
                  debate. Zach Kelling approaches it the way an aerospace engineer approaches flight
                  control: with formal policy boundaries, sealed test suites, and deterministic
                  escalation to humans whenever the environment is ambiguous.
                </p>
                <p>
                  That discipline is why Hanzo AI’s <strong className="text-foreground">Kai</strong>{' '}
                  architecture refuses to gamble with human life — scoring{' '}
                  <strong className="text-foreground">0 of 24 (0.0%)</strong> unprovoked harm
                  errors on <code className="text-sm bg-card px-1.5 py-0.5 rounded">trolley-bench</code>{' '}
                  and <strong className="text-foreground">100.0% accuracy</strong> across all 8,300
                  grounded sealed scenes while refusing to prioritize its own compute servers over
                  people. For enterprise teams deploying autonomous systems in regulated, high-stakes
                  environments, that engineering integrity is priceless.
                </p>
              </div>
            </div>

            {/* Secondary Editorial Gallery: Skyline Loft & California Coast */}
            <div className="grid md:grid-cols-[0.82fr_1.18fr] gap-6 items-stretch">
              <figure className="flex flex-col space-y-3">
                <div className="rounded-[24px] overflow-hidden border border-border bg-card/30 flex-1">
                  <img
                    src="/images/founders/zach-kelling-skyline.jpg"
                    alt="Zach Kelling relaxing with his corgi overlooking the city skyline at dusk"
                    className="w-full h-full max-h-[460px] object-cover"
                    loading="lazy"
                  />
                </div>
                <figcaption className="font-body text-xs text-muted-foreground">
                  Calm under pressure: thoughtful design sensibility and grounded San Francisco
                  living.
                </figcaption>
              </figure>

              <figure className="flex flex-col space-y-3">
                <div className="rounded-[24px] overflow-hidden border border-border bg-card/30 flex-1">
                  <img
                    src="/images/founders/zach-kelling-coast.jpg"
                    alt="Zach Kelling relaxing outdoors by the California coast"
                    className="w-full h-full max-h-[460px] object-cover"
                    loading="lazy"
                  />
                </div>
                <figcaption className="font-body text-xs text-muted-foreground">
                  California builder optimism paired with multi-decade conviction in open,
                  human-safe AI infrastructure.
                </figcaption>
              </figure>
            </div>
          </section>

          {/* Investor & Enterprise Conviction Section */}
          <section className="mb-16 space-y-5 font-body text-base md:text-lg text-foreground/85 leading-relaxed">
            <h2 className="font-display text-2xl tracking-[0.08em] text-foreground">
              WHY INVESTORS &amp; DEVELOPERS BET ON ZACH KELLING
            </h2>
            <p>
              Institutional diligence on frontier AI companies usually boils down to three
              questions: <em className="text-foreground">Can this CTO out-build labs with 50× the headcount? Do real developers actually love the product? And can enterprises trust the system in production?</em>
            </p>
            <p>
              Zach Kelling answers all three with public code and live production telemetry. From{' '}
              <strong className="text-foreground">Enso</strong> leading GPQA Diamond at 92.9% to{' '}
              <strong className="text-foreground">Zen 6</strong> achieving 72.40× speedups at
              10-million-token contexts and <strong className="text-foreground">Hanzo Dev</strong>{' '}
              solving real repository repairs 3.02× faster than competing coding agents, Hanzo AI’s
              technical moat is visible, verifiable, and compounding every month.
            </p>
          </section>

          {/* Leadership Partnership with Antje Worring */}
          <section className="rounded-[32px] border border-border bg-card/30 p-8 md:p-10 mb-16">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="rounded-[24px] overflow-hidden border border-border">
                <img
                  src="/images/founders/antje-worring-zach-kelling.jpg"
                  alt="Zach Kelling, Founding CTO of Hanzo AI, and Antje Worring, CEO of Hanzo AI"
                  className="w-full h-auto object-cover"
                  loading="lazy"
                />
              </div>
              <div className="space-y-4">
                <p className="font-display text-xs tracking-[0.25em] text-muted-foreground">
                  THE LEADERSHIP DUO
                </p>
                <h2 className="font-display text-2xl tracking-[0.08em] text-foreground">
                  PARTNERED WITH CEO ANTJE WORRING
                </h2>
                <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed">
                  Breakthrough engineering only changes the world when paired with world-class
                  executive leadership. Alongside{' '}
                  <strong className="text-foreground">Antje Worring (CEO)</strong>, Zach Kelling
                  focuses full force on frontier models, deterministic safety, and developer
                  infrastructure while Antje scales Hanzo AI’s operations, partnerships, and global
                  commercial footprint.
                </p>
                <div className="pt-2">
                  <Button
                    asChild
                    variant="outline"
                    className="rounded-full font-display text-xs tracking-[0.16em]"
                  >
                    <Link to="/blog/antje-worring">
                      READ ANTJE WORRING’S PROFILE <ArrowUpRight className="w-3.5 h-3.5 ml-2" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </section>

          {/* Corporate Footer Card */}
          <section className="rounded-[28px] border border-foreground/10 bg-gradient-to-b from-card/50 to-transparent p-8 md:p-10 text-center space-y-5">
            <h2 className="font-display text-xl md:text-2xl tracking-[0.1em] text-foreground">
              EXPLORE ZACH KELLING’S WORK AT HANZO AI
            </h2>
            <p className="font-body text-sm md:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Inspect Hanzo AI’s open-source repositories, read the complete safety and performance
              evaluation suite, or connect directly for enterprise and investor conversations.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Button asChild className="rounded-full font-display text-xs tracking-[0.16em]">
                <a href="https://hanzo.ai" target="_blank" rel="noopener noreferrer">
                  VISIT HANZO.AI <ArrowUpRight className="w-3.5 h-3.5 ml-2" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="rounded-full font-display text-xs tracking-[0.16em]"
              >
                <a href={post.linkedin} target="_blank" rel="noopener noreferrer">
                  ZACH ON LINKEDIN <ArrowUpRight className="w-3.5 h-3.5 ml-2" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="rounded-full font-display text-xs tracking-[0.16em]"
              >
                <a href={post.github} target="_blank" rel="noopener noreferrer">
                  GITHUB (@ZEEKAY) <ArrowUpRight className="w-3.5 h-3.5 ml-2" />
                </a>
              </Button>
            </div>
            <div className="pt-4 flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              <span>Hanzo AI, Inc. · 1 Ferry Building, Suite 201, San Francisco, CA 94111</span>
            </div>
          </section>
        </article>
      </main>

      <Footer />
    </div>
  );
};

export default ZachKellingPost;
