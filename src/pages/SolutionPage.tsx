import React from 'react';
import {
  Bug,
  Camera,
  ClipboardCheck,
  Cpu,
  ScanSearch,
  ShieldCheck,
  WifiOff,
} from 'lucide-react';
import { SOLUTION_CAPABILITIES } from '../data/siteData';
import { PageHero } from '../components/PageHero';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Badge } from '../components/ui/Badge';
import { HowItWorksDiagram } from '../components/HowItWorksDiagram';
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

const statusVariant = {
  'Core Architecture': 'medical' as const,
  'In Development': 'cyan' as const,
  'Target Capability': 'neutral' as const,
};

export const SolutionPage: React.FC = () => (
  <PageTransition>
    <PageHero
      eyebrow="Our Solution"
      breadcrumb="Our Solution"
      title="AI-Powered Diagnostic Support Built for Real Microscopy Workflows"
      description="ParaVision combines digital microscopy, computer vision, and edge-ready AI concepts to assist qualified laboratory professionals in screening for malaria and intestinal parasites."
    />

    {/* TRANSPARENT DEVELOPMENT STATUS LEGEND */}
    <section className="py-16 lg:py-20 bg-white">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-2xl bg-surface-muted border border-surface-border p-5 mb-12">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-medical shrink-0 mt-0.5" />
            <p className="text-sm text-charcoal-muted leading-relaxed">
              <strong className="text-navy">Responsible Claim Policy:</strong> We distinguish
              clearly between foundational architecture, capabilities under active development, and
              target deployment goals. Experimental capabilities are never represented as clinically
              certified or fully deployed.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <Badge variant="medical">Core Architecture</Badge>
            <Badge variant="cyan">In Development</Badge>
            <Badge variant="neutral">Target Capability</Badge>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SOLUTION_CAPABILITIES.map((cap, idx) => {
            const Icon = capIcons[cap.icon];
            return (
              <Reveal key={cap.id} delay={idx * 0.05}>
                <article className="h-full rounded-card bg-white border border-surface-border p-6 shadow-card hover:shadow-cardHover transition-all flex flex-col">
                  <div className="flex items-start justify-between gap-3 mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-navy text-cyanTech flex items-center justify-center">
                      <Icon className="w-6 h-6" />
                    </div>
                    <Badge variant={statusVariant[cap.status]}>{cap.status}</Badge>
                  </div>
                  <span className="text-[11px] font-bold tracking-wider text-medical mb-1 tabular-nums">
                    CAPABILITY {cap.number}
                  </span>
                  <h2 className="font-display text-xl font-bold text-navy mb-3">{cap.title}</h2>
                  <p className="text-sm text-charcoal-muted leading-relaxed mb-4">
                    {cap.description}
                  </p>
                  <p className="mt-auto pt-4 border-t border-surface-border text-xs text-charcoal-subtle leading-relaxed">
                    {cap.detail}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>

    {/* MICROSCOPY SPOTLIGHT */}
    <section className="py-16 bg-surface-muted border-y border-surface-border">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Reveal>
            <div className="rounded-panel overflow-hidden bg-white border border-surface-border shadow-card h-full flex flex-col">
              <div className="overflow-hidden aspect-[16/10] bg-surface-subtle">
                <img
                  src="./images/malaria-smear.jpg"
                  alt="Brightfield Giemsa-stained thin blood smear with ring-form malaria parasites"
                  className="w-full h-full object-cover scale-[1.28]"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <Badge variant="cyan" className="mb-3">Target Domain 01</Badge>
                <h3 className="font-display text-xl font-bold text-navy">
                  Malaria Parasite Microscopy
                </h3>
                <p className="text-sm text-charcoal-muted leading-relaxed mt-2">
                  Focuses on stained blood smear analysis to highlight candidate{' '}
                  <em>Plasmodium</em>-infected erythrocytes for rapid visual confirmation by a
                  qualified microscopist.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="rounded-panel overflow-hidden bg-white border border-surface-border shadow-card h-full flex flex-col">
              <div className="overflow-hidden aspect-[16/10] bg-surface-subtle">
                <img
                  src="./images/intestinal-slide.jpg"
                  alt="Brightfield clinical parasitology wet-mount slide showing helminth egg morphology"
                  className="w-full h-full object-cover scale-[1.08]"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <Badge variant="cyan" className="mb-3">Target Domain 02</Badge>
                <h3 className="font-display text-xl font-bold text-navy">
                  Intestinal Parasite Microscopy
                </h3>
                <p className="text-sm text-charcoal-muted leading-relaxed mt-2">
                  Addresses visual screening of soil-transmitted helminth eggs—including roundworm
                  (<em>Ascaris lumbricoides</em>), whipworm (<em>Trichuris trichiura</em>), and
                  hookworms—amid realistic slide debris.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>

    {/* HOW IT WORKS */}
    <section id="how-it-works" className="py-20 lg:py-24 bg-white scroll-mt-20">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          align="center"
          eyebrow="How It Works"
          title="A Practical Four-Step Diagnostic Support Workflow"
          description="Horizontal progression on desktop, vertical flow on mobile—structured to keep laboratory professionals in control at every decision point."
          className="mb-14"
        />
        <HowItWorksDiagram />
      </div>
    </section>

    <CtaBand
      eyebrow="System Foundation"
      title="Discover the Technology Behind ParaVision"
      description="Inspect our interactive architecture diagram spanning optical acquisition, MindSpore deep learning, and Ascend edge compute platforms."
      primaryLabel="Explore Our Technology"
      primaryTo="/technology"
      secondaryLabel="View Team & Mentors"
      secondaryTo="/team"
    />
  </PageTransition>
);
