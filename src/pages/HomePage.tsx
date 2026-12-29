import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Bug,
  Camera,
  ClipboardCheck,
  Cpu,
  Globe2,
  HeartPulse,
  Microscope,
  ScanSearch,
  ShieldCheck,
  WifiOff,
  ExternalLink,
} from 'lucide-react';
import {
  ACHIEVEMENTS,
  BRAND,
  SOLUTION_CAPABILITIES,
  TECHNOLOGY_STACK,
  VERIFIED_STATS,
} from '../data/siteData';
import { HeroDiagnosticPreview } from '../components/HeroDiagnosticPreview';
import { HowItWorksDiagram } from '../components/HowItWorksDiagram';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Badge } from '../components/ui/Badge';
import { Reveal, PageTransition } from '../components/ui/MotionPrimitives';
import { CtaBand } from '../components/CtaBand';

const capIcons = {
  scan: ScanSearch,
  bug: Bug,
  camera: Camera,
  cpu: Cpu,
  clipboard: ClipboardCheck,
  wifiOff: WifiOff,
};

const statusBadgeVariant = {
  'Core Architecture': 'medical' as const,
  'In Development': 'cyan' as const,
  'Target Capability': 'neutral' as const,
};

export const HomePage: React.FC = () => {
  return (
    <PageTransition>
      {/* HERO SECTION */}
      <section className="relative bg-white overflow-hidden">
        <div className="absolute inset-0 bg-grid-subtle opacity-60 pointer-events-none" aria-hidden="true" />
        <div
          className="absolute top-0 right-0 w-[640px] h-[540px] bg-gradient-to-bl from-medical-light/80 via-cyanTech-light/30 to-transparent rounded-full blur-3xl pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative max-w-container mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Hero Text */}
            <motion.div
              initial={{ opacity: 0.92, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface-muted border border-surface-border text-xs font-semibold text-navy">
                <Award className="w-3.5 h-3.5 text-medical shrink-0" />
                <span>Huawei ICT Competition Global Grand Prize — Innovation Track</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-navy leading-[1.06] tracking-tight text-balance">
                {BRAND.heroHeadline}
              </h1>

              <p className="text-lg text-charcoal-muted leading-relaxed max-w-xl">
                {BRAND.heroDescription}
              </p>

              <p className="text-sm font-semibold text-medical tracking-wide">
                “{BRAND.tagline}”
              </p>

              <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-navy text-white text-sm font-semibold hover:bg-navy-light transition-colors shadow-md shadow-navy/15"
                >
                  Discover ParaVision
                  <ArrowRight className="w-4 h-4 text-cyanTech" />
                </Link>
                <Link
                  to="/technology"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white text-navy border border-surface-border text-sm font-semibold hover:bg-surface-muted hover:border-medical/30 transition-colors"
                >
                  Explore Our Technology
                </Link>
              </div>

              <div className="pt-4 border-t border-surface-border/80 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-charcoal-subtle">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-medical" />
                  Clinician-in-the-loop design
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Cpu className="w-4 h-4 text-medical" />
                  Edge-first AI architecture
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Globe2 className="w-4 h-4 text-medical" />
                  Built for underserved clinics
                </span>
              </div>
            </motion.div>

            {/* Hero Interactive Microscopy Preview */}
            <motion.div
              initial={{ opacity: 0.92, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 lg:pl-4"
            >
              <HeroDiagnosticPreview />
            </motion.div>
          </div>
        </div>
      </section>

      {/* RECOGNITION STRIP */}
      <section className="bg-navy text-white py-5 border-y border-white/10">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
          <div className="flex items-center gap-2.5 text-slate-300">
            <Award className="w-4 h-4 text-cyanTech shrink-0" />
            <span className="font-medium">Internationally Recognised Innovation:</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm font-semibold text-white">
            <span>Global Grand Prize · Innovation Track</span>
            <span className="hidden sm:inline text-white/25">|</span>
            <span>Nigeria National First Place</span>
            <span className="hidden sm:inline text-white/25">|</span>
            <span>Africa Regional Second Place</span>
          </div>
        </div>
      </section>

      {/* INTRODUCTION TO PARAVISION */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-6">
              <div className="relative rounded-panel overflow-hidden shadow-cardHover border border-surface-border">
                <img
                  src="./images/lab-researchers.jpg"
                  alt="Biomedical scientists examining digital microscopy data in a modern clinical research laboratory"
                  className="w-full aspect-[16/10] object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                  <span className="px-3 py-1.5 rounded-full bg-white/95 backdrop-blur-sm text-xs font-semibold text-navy shadow-sm">
                    Research-Driven Diagnostic Support
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6 space-y-6">
              <SectionHeader
                eyebrow="About ParaVision"
                title="Bridging Advanced Computer Vision and Frontline Microscopy"
                description="ParaVision is an AI-powered medical diagnostic technology initiative created to strengthen microscopic examination of malaria parasites and intestinal parasites in communities where specialist resources are scarce."
              />

              <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed">
                By pairing accessible digital microscopy with modern computer vision pipelines,
                ParaVision aims to assist trained laboratory professionals with consistent visual
                review, structured reporting, and potential offline edge operation—without replacing
                the vital judgement of clinicians.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="rounded-2xl bg-surface-muted p-4 border border-surface-border">
                  <Microscope className="w-5 h-5 text-medical mb-2" />
                  <h3 className="font-display text-sm font-bold text-navy">Our Mission</h3>
                  <p className="text-xs text-charcoal-muted mt-1 leading-relaxed">
                    Make intelligent diagnostic support more accessible through AI and digital
                    microscopy.
                  </p>
                </div>
                <div className="rounded-2xl bg-surface-muted p-4 border border-surface-border">
                  <HeartPulse className="w-5 h-5 text-medical mb-2" />
                  <h3 className="font-display text-sm font-bold text-navy">Our Vision</h3>
                  <p className="text-xs text-charcoal-muted mt-1 leading-relaxed">
                    Reliable diagnostic technologies available regardless of geographical or
                    economic circumstance.
                  </p>
                </div>
              </div>

              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-medical hover:text-medical-hover transition-colors group"
              >
                Read our full story and mission
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* THE HEALTHCARE PROBLEM — VERIFIED WHO DATA */}
      <section className="py-20 lg:py-24 bg-surface-muted border-y border-surface-border">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <SectionHeader
              eyebrow="The Global Challenge"
              title="Why Parasitic Diagnostics Remain Unequal"
              description="Parasitic infections disproportionately affect communities with the fewest diagnostic laboratories and trained microscopists. Verified World Health Organization data illustrates the scale of the challenge."
            />
            <Link
              to="/problem"
              className="inline-flex items-center gap-2 text-sm font-semibold text-medical hover:text-medical-hover shrink-0 group"
            >
              Explore the problem in depth
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {VERIFIED_STATS.map((stat, idx) => (
              <Reveal key={stat.id} delay={idx * 0.06}>
                <div className="h-full rounded-card bg-white border border-surface-border p-6 shadow-card flex flex-col">
                  <p className="font-display text-4xl font-extrabold text-navy tabular-nums">
                    {stat.value}
                  </p>
                  <h3 className="font-display text-sm font-bold text-medical mt-2">{stat.label}</h3>
                  <p className="text-sm text-charcoal-muted leading-relaxed mt-3 flex-1">
                    {stat.detail}
                  </p>
                  <a
                    href={stat.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 pt-3 border-t border-surface-border inline-flex items-center gap-1.5 text-[11px] font-medium text-charcoal-subtle hover:text-medical transition-colors"
                  >
                    <span>Source: {stat.source}</span>
                    <ExternalLink className="w-3 h-3 shrink-0" />
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SOLUTION CAPABILITIES PREVIEW */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <SectionHeader
              eyebrow="Our Solution"
              title="Intelligent Capabilities Built Around Clinical Reality"
              description="Six integrated focus areas designed to augment microscopy workflows—with transparent distinction between core architecture, active development, and target capabilities."
            />
            <Link
              to="/solution"
              className="inline-flex items-center gap-2 text-sm font-semibold text-medical hover:text-medical-hover shrink-0 group"
            >
              View full solution overview
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SOLUTION_CAPABILITIES.map((cap, idx) => {
              const Icon = capIcons[cap.icon];
              return (
                <Reveal key={cap.id} delay={idx * 0.05}>
                  <div className="group h-full rounded-card bg-white border border-surface-border p-6 shadow-card hover:shadow-cardHover hover:border-medical/30 transition-all duration-300 flex flex-col">
                    <div className="flex items-start justify-between gap-3 mb-5">
                      <div className="w-11 h-11 rounded-xl bg-medical-light text-medical flex items-center justify-center group-hover:bg-navy group-hover:text-cyanTech transition-colors duration-300">
                        <Icon className="w-5 h-5" />
                      </div>
                      <Badge variant={statusBadgeVariant[cap.status]}>{cap.status}</Badge>
                    </div>
                    <span className="text-[11px] font-bold tracking-wider text-charcoal-subtle mb-1 tabular-nums">
                      CAPABILITY {cap.number}
                    </span>
                    <h3 className="font-display text-lg font-bold text-navy mb-2.5">
                      {cap.title}
                    </h3>
                    <p className="text-sm text-charcoal-muted leading-relaxed flex-1">
                      {cap.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20 lg:py-24 bg-surface-muted border-y border-surface-border">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            align="center"
            eyebrow="How It Works"
            title="Four Steps From Sample Slide to Diagnostic Support"
            description="A streamlined workflow conceived to align with existing laboratory slide preparation while adding structured computational assistance."
            className="mb-14"
          />
          <HowItWorksDiagram />
        </div>
      </section>

      {/* TECHNOLOGY PREVIEW */}
      <section className="py-20 lg:py-24 bg-navy text-white overflow-hidden relative">
        <div className="absolute inset-0 bg-grid-dark opacity-50 pointer-events-none" aria-hidden="true" />
        <div className="relative max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-6 space-y-6">
              <SectionHeader
                theme="dark"
                eyebrow="Technology Foundation"
                title="Engineered on Edge AI & Open-Source Foundations"
                description="ParaVision integrates an end-to-end technology stack spanning optical capture, MindSpore deep learning, Huawei ModelArts training workflows, and compact Ascend edge compute platforms."
              />

              <div className="grid grid-cols-2 sm:grid-cols-2 gap-3 pt-2">
                {TECHNOLOGY_STACK.map((tech) => (
                  <div
                    key={tech.id}
                    className="rounded-xl bg-white/[0.06] border border-white/10 px-4 py-3 hover:border-cyanTech/40 transition-colors"
                  >
                    <p className="font-display text-sm font-bold text-white">{tech.name}</p>
                    <p className="text-[11px] text-cyanTech/90 mt-0.5">{tech.category}</p>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  to="/technology"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-medical text-white text-sm font-semibold hover:bg-medical-hover transition-colors"
                >
                  Inspect Architecture Diagram
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="rounded-panel overflow-hidden border border-white/15 shadow-2xl">
                <img
                  src="./images/edge-ai-hardware.jpg"
                  alt="Compact edge AI computing module beside a precision digital microscope optical camera unit"
                  className="w-full aspect-[16/10] object-cover"
                  loading="lazy"
                />
                <div className="bg-navy-light/95 px-6 py-4 flex flex-wrap items-center justify-between gap-2 text-xs border-t border-white/10">
                  <span className="text-slate-200 font-medium">
                    Illustrative edge AI & digital optics hardware concept
                  </span>
                  <span className="text-cyanTech font-semibold">Low-Connectivity Focus</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ACHIEVEMENTS & SOCIAL IMPACT */}
      <section className="py-20 lg:py-24 bg-surface-muted border-b border-surface-border">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <SectionHeader
              eyebrow="Impact & Recognition"
              title="Validated on the International Innovation Stage"
              description="ParaVision earned top honours across national, regional, and global stages of the Huawei ICT Competition for its vision of accessible, AI-assisted parasitic diagnostics."
            />
            <Link
              to="/impact"
              className="inline-flex items-center gap-2 text-sm font-semibold text-medical hover:text-medical-hover shrink-0 group"
            >
              See achievements & roadmap
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <Reveal className="lg:col-span-5">
              <div className="h-full rounded-panel overflow-hidden border border-surface-border shadow-card bg-navy flex flex-col">
                <img
                  src="./images/innovation-trophy.jpg"
                  alt="Faceted optical crystal global innovation award trophy illuminated in deep navy and cyan light"
                  className="w-full h-64 lg:h-full object-cover min-h-[240px]"
                  loading="lazy"
                />
              </div>
            </Reveal>

            <div className="lg:col-span-7 grid grid-cols-1 gap-4">
              {ACHIEVEMENTS.map((award, idx) => (
                <Reveal key={award.id} delay={idx * 0.06}>
                  <div className="rounded-card bg-white border border-surface-border p-6 shadow-card hover:shadow-cardHover transition-all flex flex-col sm:flex-row sm:items-start gap-4">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                        award.tier === 'Global'
                          ? 'bg-navy text-cyanTech'
                          : 'bg-medical-light text-medical'
                      }`}
                    >
                      <Award className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <Badge variant={award.tier === 'Global' ? 'navy' : 'medical'}>
                          {award.tier} Stage
                        </Badge>
                        <span className="text-xs font-medium text-charcoal-subtle">
                          {award.organization}
                        </span>
                      </div>
                      <h3 className="font-display text-xl font-bold text-navy">
                        {award.title}{' '}
                        <span className="font-medium text-medical">— {award.subtitle}</span>
                      </h3>
                      <p className="text-sm text-charcoal-muted leading-relaxed mt-1.5">
                        {award.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </PageTransition>
  );
};
