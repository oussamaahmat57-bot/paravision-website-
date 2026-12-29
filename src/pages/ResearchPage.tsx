import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Cpu,
  FileText,
  FlaskConical,
  Handshake,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { RESEARCH_ITEMS } from '../data/siteData';
import { PageHero } from '../components/PageHero';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Badge } from '../components/ui/Badge';
import { Reveal, PageTransition } from '../components/ui/MotionPrimitives';
import { CtaBand } from '../components/CtaBand';

const FOCUS_AREAS = [
  {
    icon: BookOpen,
    title: 'Research Publications',
    description:
      'Preparing manuscripts documenting optical workflow design, edge-first architecture, and human-in-the-loop parasitology support.',
  },
  {
    icon: FileText,
    title: 'Technical Documentation',
    description:
      'Structured engineering blueprints detailing image pre-processing, MindSpore deployment patterns, and local storage safeguards.',
  },
  {
    icon: Handshake,
    title: 'Research Collaborations',
    description:
      'Seeking partnerships with universities, teaching hospitals, and public health reference laboratories for ethical data curation.',
  },
  {
    icon: Cpu,
    title: 'AI Development',
    description:
      'Exploring lightweight detection architectures, robustness across staining variation, and model quantisation for edge NPUs.',
  },
  {
    icon: Sparkles,
    title: 'Future Innovations',
    description:
      'Investigating broader diagnostic-support applications, automated quality checks for slide focus, and multilingual clinician UI.',
  },
  {
    icon: ShieldCheck,
    title: 'Scientific Validation',
    description:
      'Prioritising independent expert-annotated benchmarks and formal ethical approval prior to publishing clinical performance claims.',
  },
];

const statusVariant = {
  'Coming Soon': 'medical' as const,
  Drafting: 'amber' as const,
  'Open Call': 'cyan' as const,
  Planned: 'neutral' as const,
};

export const ResearchPage: React.FC = () => (
  <PageTransition>
    <PageHero
      eyebrow="Research & Innovation"
      breadcrumb="Research & Innovation"
      title="Grounded in Rigorous Science & Open Collaboration"
      description="ParaVision approaches medical AI with transparency—building toward peer-reviewed evidence, reproducible technical documentation, and clinically responsible validation."
    />

    {/* SIX RESEARCH PILLARS */}
    <section className="py-20 bg-white border-b border-surface-border">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Focus Areas"
          title="Six Pillars of Our Research Agenda"
          description="From early technical documentation to multi-site scientific validation planning."
          className="mb-12"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FOCUS_AREAS.map((area, idx) => {
            const Icon = area.icon;
            return (
              <Reveal key={area.title} delay={idx * 0.05}>
                <div className="h-full rounded-card bg-surface-muted/70 border border-surface-border p-6 hover:bg-white hover:shadow-cardHover transition-all">
                  <div className="w-11 h-11 rounded-xl bg-navy text-cyanTech flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h2 className="font-display text-lg font-bold text-navy mb-2">{area.title}</h2>
                  <p className="text-sm text-charcoal-muted leading-relaxed">{area.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>

    {/* PUBLICATIONS & DOCUMENTATION CARDS */}
    <section className="py-20 bg-surface-muted">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Repository"
          title="Publications, Briefs & Validation Plans"
          description="Placeholder cards reserved for verified manuscripts, technical papers, and external links as they become publicly available."
          className="mb-12"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {RESEARCH_ITEMS.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.06}>
              <article className="h-full rounded-card bg-white border border-surface-border p-6 sm:p-7 shadow-card flex flex-col">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-medical">
                    <FlaskConical className="w-3.5 h-3.5" />
                    {item.category}
                  </span>
                  <Badge variant={statusVariant[item.status]}>{item.status}</Badge>
                </div>

                <h3 className="font-display text-xl font-bold text-navy leading-snug mb-2">
                  {item.title}
                </h3>
                <p className="text-xs font-medium text-charcoal-subtle mb-4">
                  {item.authors} · {item.date}
                </p>
                <p className="text-sm text-charcoal-muted leading-relaxed flex-1">
                  {item.summary}
                </p>

                <div className="mt-6 pt-4 border-t border-surface-border flex items-center justify-between">
                  <span className="text-xs text-charcoal-subtle">
                    {item.status === 'Open Call'
                      ? 'Accepting institutional enquiries'
                      : 'External link pending publication'}
                  </span>
                  {item.status === 'Open Call' ? (
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-medical hover:text-medical-hover transition-colors"
                    >
                      Collaborate <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  ) : (
                    <span className="text-xs font-semibold text-slate-400">Drafting</span>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <CtaBand
      eyebrow="Academic & Clinical Partnerships"
      title="Co-Design Responsible Evaluation Studies With Us"
      description="Reach out if your institution works in malaria research, neglected tropical diseases, digital pathology, or edge AI systems."
      primaryLabel="Propose a Collaboration"
      primaryTo="/contact"
      secondaryLabel="Explore Technology Stack"
      secondaryTo="/technology"
    />
  </PageTransition>
);
