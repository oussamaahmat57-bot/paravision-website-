import React from 'react';
import {
  Cpu,
  Database,
  Eye,
  Info,
  Microscope,
  Network,
  Server,
  Terminal,
} from 'lucide-react';
import { TECHNOLOGY_STACK } from '../data/siteData';
import { PageHero } from '../components/PageHero';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Badge } from '../components/ui/Badge';
import { SystemArchitectureDiagram } from '../components/SystemArchitectureDiagram';
import { Reveal, PageTransition } from '../components/ui/MotionPrimitives';
import { CtaBand } from '../components/CtaBand';

const techIconById: Record<string, React.FC<{ className?: string }>> = {
  'ascend-310b4': Cpu,
  'orange-pi-aipro': Server,
  mindspore: Network,
  modelarts: Database,
  openeuler: Terminal,
  'computer-vision': Eye,
  'deep-learning': Network,
  'digital-microscopy': Microscope,
};

export const TechnologyPage: React.FC = () => (
  <PageTransition>
    <PageHero
      eyebrow="Our Technology"
      breadcrumb="Our Technology"
      title="Edge AI, Open-Source Systems & Digital Microscopy"
      description="ParaVision brings together modern optical imaging, deep learning frameworks, and energy-efficient embedded hardware platforms engineered for intelligent microscopic analysis."
    />

    {/* INTERACTIVE ARCHITECTURE */}
    <section id="architecture" className="py-16 lg:py-20 bg-white scroll-mt-20">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <SystemArchitectureDiagram />

        <div className="mt-6 rounded-2xl bg-surface-muted border border-surface-border p-4 sm:p-5 flex items-start gap-3 text-sm text-charcoal-muted">
          <Info className="w-5 h-5 text-medical shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong className="text-navy">Deployment Transparency:</strong> Technology components
            listed below reflect ParaVision’s architecture, prototype development stack, and target
            deployment platforms. Inclusion does not imply universal field deployment across all
            clinical environments.
          </p>
        </div>
      </div>
    </section>

    {/* TECHNOLOGY STACK GRID */}
    <section className="py-20 bg-surface-muted border-y border-surface-border">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Core Stack"
          title="Eight Foundational Technologies"
          description="Each hardware, software, and scientific layer serves a distinct responsibility within the image acquisition, training, inference, and clinician review pipeline."
          className="mb-12"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {TECHNOLOGY_STACK.map((tech, idx) => {
            const Icon = techIconById[tech.id] ?? Cpu;
            return (
              <Reveal key={tech.id} delay={idx * 0.04}>
                <article className="h-full rounded-card bg-white border border-surface-border p-6 shadow-card hover:shadow-cardHover hover:border-medical/30 transition-all flex flex-col">
                  <div className="flex items-start justify-between gap-2 mb-5">
                    <div className="w-11 h-11 rounded-xl bg-navy text-cyanTech flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <Badge variant="medical">{tech.category}</Badge>
                  </div>
                  <h3 className="font-display text-lg font-bold text-navy">{tech.name}</h3>
                  <p className="text-xs font-semibold text-medical mt-1 mb-3">
                    {tech.roleInArchitecture}
                  </p>
                  <p className="text-sm text-charcoal-muted leading-relaxed flex-1">
                    {tech.description}
                  </p>
                  <p className="mt-4 pt-3 border-t border-surface-border text-[11px] font-medium text-charcoal-subtle">
                    Status: {tech.statusNote}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>

    {/* HARDWARE CONCEPT SHOWCASE */}
    <section className="py-20 bg-white">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-6">
            <div className="rounded-panel overflow-hidden border border-surface-border shadow-cardHover">
              <img
                src="./images/edge-ai-hardware.jpg"
                alt="Compact embedded edge AI module beside a precision digital microscope camera unit"
                className="w-full aspect-[16/10] object-cover"
                loading="lazy"
              />
            </div>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-6 space-y-5">
            <SectionHeader
              eyebrow="Edge-First Design"
              title="Built With Low-Connectivity Clinics in Mind"
              description="Cloud-only diagnostic platforms struggle where broadband is intermittent or costly. By targeting compact edge AI accelerators paired with openEuler and MindSpore, ParaVision explores reliable local inference."
            />
            <ul className="space-y-3 text-sm text-charcoal-muted">
              <li className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-medical mt-2 shrink-0" />
                <span>
                  <strong className="text-navy">Decoupled training & inference:</strong> Heavy model
                  iteration occurs off-device in Huawei ModelArts, keeping field hardware focused on
                  streamlined inference.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-medical mt-2 shrink-0" />
                <span>
                  <strong className="text-navy">Compact form factor:</strong> Platforms such as
                  Orange Pi AIPro paired with Ascend 310B4 support bench-side laboratory integration
                  concepts.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-medical mt-2 shrink-0" />
                <span>
                  <strong className="text-navy">Local data stewardship:</strong> On-device image
                  processing can reduce unnecessary transmission of sensitive patient micrographs.
                </span>
              </li>
            </ul>
          </Reveal>
        </div>
      </div>
    </section>

    <CtaBand
      eyebrow="Partner on Engineering"
      title="Interested in Edge AI or Hardware Collaboration?"
      description="We welcome technical mentorship, embedded optics collaboration, and cloud/compute partnerships to advance ParaVision from prototype to validated research platform."
      primaryLabel="Discuss Technology Partnerships"
      primaryTo="/contact"
      secondaryLabel="View Research Roadmap"
      secondaryTo="/research"
    />
  </PageTransition>
);
