import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SEOHead from '@/components/seo/SEOHead';
import LeadershipBenchmarks from '@/components/LeadershipBenchmarks';
import { FOUNDER_POSTS } from '@/data/founderPosts';
import { Button } from '@/components/ui/button';
import {
  ArrowUpRight,
  Building2,
  ShieldCheck,
  Compass,
  Sparkles,
  Linkedin,
  Github,
  Globe,
  MapPin,
} from 'lucide-react';

const post = FOUNDER_POSTS.antje;

const executivePillars = [
  {
    icon: ShieldCheck,
    title: 'GOVERNANCE & TRUST',
    body: 'Treats AI safety and the preservation of human life as core corporate fiduciary duties — backed by sealed, auditable benchmarks rather than marketing slogans.',
  },
  {
    icon: Building2,
    title: 'OPERATIONAL DISCIPLINE',
    body: 'Proven operator across both physical and frontier-tech businesses in San Francisco, known for tight execution, capital efficiency, and zero tolerance for shortcuts.',
  },
  {
    icon: Compass,
    title: 'ECOSYSTEM & CAPITAL STRATEGY',
    body: 'Builds durable partnerships with institutional investors, enterprise customers, and global developer communities across the Hanzo AI ecosystem.',
  },
];

const AntjeWorringPost = () => {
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
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                EXECUTIVE PROFILE · HANZO AI
              </span>
              <span className="font-body text-xs text-muted-foreground">
                Published December 6, 2026 · 7 min read
              </span>
            </div>

            <h1 className="font-display font-semibold text-3xl sm:text-4xl md:text-5xl tracking-[0.04em] leading-[1.15] text-foreground mb-6">
              {post.headline}
            </h1>

            <p className="font-body text-lg md:text-xl text-muted-foreground leading-relaxed mb-8">
              In an AI market crowded with loud promises and thin execution,{' '}
              <strong className="text-foreground font-medium">Antje Worring</strong> stands apart.
              As <strong className="text-foreground font-medium">CEO of Hanzo AI</strong>, she pairs
              razor-sharp operational judgment with effortless cultural fluency — steering one of
              the world’s most rigorous AI safety and frontier-model platforms into an enduring,
              institution-ready business.
            </p>

            {/* Quick Verification Bar for Investors & Enterprise Buyers */}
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
                GITHUB (@ZOOQUEEN)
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
                src="/images/founders/antje-worring-hero.jpg"
                alt="Antje Worring, CEO of Hanzo AI, holding a mug reading I'm Hot For AI under a clear blue sky"
                className="w-full h-auto object-cover"
              />
            </div>
            <figcaption className="mt-3 text-center font-body text-xs text-muted-foreground">
              Antje Worring, CEO of Hanzo AI — bringing clarity, wit, and executive composure to
              frontier artificial intelligence.
            </figcaption>
          </figure>

          {/* Opening Narrative + Portrait */}
          <section className="grid md:grid-cols-[1.25fr_0.75fr] gap-10 items-start mb-16">
            <div className="space-y-6 font-body text-base md:text-lg text-foreground/85 leading-relaxed">
              <h2 className="font-display text-2xl tracking-[0.08em] text-foreground">
                A MODERN CEO WITH RARE RANGE
              </h2>
              <p>
                Spend ten minutes in a room with <strong className="text-foreground">Antje Worring</strong>{' '}
                and two things become immediately clear: she is remarkably sharp, and she has zero
                interest in performative Silicon Valley theater. Investors who meet dozens of AI
                executives every week consistently remark on the contrast. Antje speaks in concrete
                unit economics, real customer deployments, and verifiable safety guarantees — not
                vague slide-deck abstractions.
              </p>
              <p>
                As <strong className="text-foreground">CEO of Hanzo AI</strong>, Antje leads
                corporate leadership, operations, strategic ecosystem partnerships, and commercial
                execution. While many frontier AI companies struggle to bridge deep research with
                dependable enterprise delivery, Antje has built Hanzo AI’s operating cadence around
                accountability: clear product milestones, transparent pricing, resilient
                infrastructure, and executive relationships built on long-term trust.
              </p>
              <p>
                What makes her especially magnetic — both in boardrooms and across San Francisco’s
                builder community — is that she never confuses seriousness with stiffness. She brings
                warmth, aesthetic precision, and international poise to every partnership, proving
                that the smartest operators in the room can also be the people you genuinely want to
                build alongside for the next decade.
              </p>
            </div>

            <figure className="space-y-3">
              <div className="rounded-[24px] overflow-hidden border border-border bg-card/30">
                <img
                  src="/images/founders/antje-worring-cafe.jpg"
                  alt="Antje Worring, CEO of Hanzo AI, at an outdoor European cafe"
                  className="w-full h-auto object-cover"
                  loading="lazy"
                />
              </div>
              <figcaption className="font-body text-xs text-muted-foreground">
                Global perspective, grounded execution: Antje Worring connects international
                partners, enterprise leaders, and San Francisco’s frontier AI community.
              </figcaption>
            </figure>
          </section>

          {/* 3 Executive Pillars */}
          <section className="grid md:grid-cols-3 gap-5 mb-16">
            {executivePillars.map((pillar) => (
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

          {/* Craftsmanship & Real-World Business Proof + Stupa Wide Shot */}
          <section className="mb-16 space-y-8">
            <div className="space-y-5 font-body text-base md:text-lg text-foreground/85 leading-relaxed">
              <h2 className="font-display text-2xl tracking-[0.08em] text-foreground">
                FROM REAL-WORLD OPERATIONS TO FRONTIER AI
              </h2>
              <p>
                Great investors look for founders who know how real businesses actually work — where
                supply chains, customer retention, quality control, and reputation matter every
                single week. Before and alongside her executive leadership at{' '}
                <a
                  href="https://hanzo.ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground underline underline-offset-4 hover:opacity-80"
                >
                  Hanzo AI
                </a>
                , Antje built a reputation in San Francisco for uncompromising quality — founding{' '}
                <Link
                  to="/about"
                  className="text-foreground underline underline-offset-4 hover:opacity-80"
                >
                  SF Secret Menu
                </Link>
                , a 4.9★ Bay Area culinary institution sourcing 98% organic local ingredients, and
                championing regenerative community initiatives alongside{' '}
                <Link
                  to="/zoo-ngo"
                  className="text-foreground underline underline-offset-4 hover:opacity-80"
                >
                  The Zoolabs Foundation
                </Link>
                .
              </p>
              <p>
                That operational DNA translates directly into how Hanzo AI serves enterprise and
                developer customers today. Whether an organization is deploying mission-critical AI
                agents, sovereign model clusters, or high-throughput decision engines, Antje insists
                on the same standard: <em className="text-foreground">never ship anything you would not personally stake your name on.</em>
              </p>
            </div>

            <figure className="space-y-3">
              <div className="rounded-[28px] overflow-hidden border border-border bg-card/30">
                <img
                  src="/images/founders/antje-worring-stupa.jpg"
                  alt="Antje Worring outdoors on a green hillside in front of a white stupa"
                  className="w-full h-auto object-cover"
                  loading="lazy"
                />
              </div>
              <figcaption className="font-body text-xs text-muted-foreground text-center">
                Stewardship over hype: Antje’s leadership philosophy centers on clarity, human
                dignity, and building technology worthy of public trust.
              </figcaption>
            </figure>
          </section>

          {/* Verified Hanzo AI Safety & Human-Life Preservation Benchmarks */}
          <LeadershipBenchmarks perspective="ceo" />

          {/* Why Investors Back Antje Worring + Golden Hour Portrait */}
          <section className="grid md:grid-cols-[0.78fr_1.22fr] gap-10 items-center mb-16">
            <figure className="space-y-3">
              <div className="rounded-[24px] overflow-hidden border border-border bg-card/30">
                <img
                  src="/images/founders/antje-worring-golden-hour.jpg"
                  alt="Antje Worring, CEO of Hanzo AI, in golden hour light"
                  className="w-full h-auto object-cover"
                  loading="lazy"
                />
              </div>
              <figcaption className="font-body text-xs text-muted-foreground">
                Composed, magnetic, and relentlessly focused on long-term value creation.
              </figcaption>
            </figure>

            <div className="space-y-6 font-body text-base md:text-lg text-foreground/85 leading-relaxed">
              <h2 className="font-display text-2xl tracking-[0.08em] text-foreground">
                WHY INVESTORS &amp; ENTERPRISE CUSTOMERS TRUST ANTJE WORRING
              </h2>
              <p>
                As enterprises move AI from prototypes into healthcare, finance, robotics, and
                critical infrastructure, the winning companies will not be the ones that cut corners
                for a demo — they will be the ones whose systems behave deterministically when human
                lives and real capital are on the line.
              </p>
              <p>
                Under Antje Worring’s leadership, Hanzo AI has positioned itself at the exact
                intersection institutional capital looks for:
              </p>
              <ul className="space-y-3 text-base text-muted-foreground">
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" />
                  <span>
                    <strong className="text-foreground">Defensible Safety Leadership:</strong>{' '}
                    Verifiable zero-error grounded safety on 8,300 sealed scenes and 100% human
                    escalation under ambiguity at{' '}
                    <a
                      href="https://hanzo.ai/benchmarks"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-foreground underline underline-offset-4"
                    >
                      hanzo.ai/benchmarks
                    </a>
                    .
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" />
                  <span>
                    <strong className="text-foreground">Commercial &amp; Cost Advantage:</strong>{' '}
                    Frontier reasoning (Enso 92.9% GPQA Diamond) paired with 50% lower decision-API
                    inference cost and 3.02× faster autonomous software engineering.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" />
                  <span>
                    <strong className="text-foreground">High-Integrity Leadership:</strong> A CEO
                    whose personal reputation, operational rigor, and long-horizon alignment make
                    every stakeholder — from seed investors to Fortune 500 buyers — confident in
                    what Hanzo AI ships next.
                  </span>
                </li>
              </ul>
            </div>
          </section>

          {/* Leadership Partnership with Zach Kelling */}
          <section className="rounded-[32px] border border-border bg-card/30 p-8 md:p-10 mb-16">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="rounded-[24px] overflow-hidden border border-border">
                <img
                  src="/images/founders/antje-worring-zach-kelling.jpg"
                  alt="Antje Worring, CEO of Hanzo AI, and Zach Kelling, Founding CTO of Hanzo AI"
                  className="w-full h-auto object-cover"
                  loading="lazy"
                />
              </div>
              <div className="space-y-4">
                <p className="font-display text-xs tracking-[0.25em] text-muted-foreground">
                  THE LEADERSHIP DUO
                </p>
                <h2 className="font-display text-2xl tracking-[0.08em] text-foreground">
                  BUILT WITH FOUNDING CTO ZACH KELLING
                </h2>
                <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed">
                  Every iconic technology company rests on an extraordinary executive partnership.
                  Together, <strong className="text-foreground">Antje Worring (CEO)</strong> and{' '}
                  <strong className="text-foreground">Zach Kelling (Founding CTO)</strong> combine
                  disciplined corporate execution with deep foundational systems engineering —
                  proving that frontier AI can be simultaneously fast, open, profitable, and built
                  around the preservation of human life.
                </p>
                <div className="pt-2">
                  <Button
                    asChild
                    variant="outline"
                    className="rounded-full font-display text-xs tracking-[0.16em]"
                  >
                    <Link to="/blog/zach-kelling">
                      READ ZACH KELLING’S PROFILE <ArrowUpRight className="w-3.5 h-3.5 ml-2" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </section>

          {/* Corporate Footer Card */}
          <section className="rounded-[28px] border border-foreground/10 bg-gradient-to-b from-card/50 to-transparent p-8 md:p-10 text-center space-y-5">
            <h2 className="font-display text-xl md:text-2xl tracking-[0.1em] text-foreground">
              CONNECT WITH ANTJE WORRING &amp; HANZO AI
            </h2>
            <p className="font-body text-sm md:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              For institutional investor inquiries, enterprise deployments, or strategic partnerships
              with Hanzo AI, explore the live platform and verified safety benchmarks directly.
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
                  ANTJE ON LINKEDIN <ArrowUpRight className="w-3.5 h-3.5 ml-2" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="rounded-full font-display text-xs tracking-[0.16em]"
              >
                <a href="https://hanzo.ai/benchmarks" target="_blank" rel="noopener noreferrer">
                  VIEW BENCHMARKS <ArrowUpRight className="w-3.5 h-3.5 ml-2" />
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

export default AntjeWorringPost;
