import React from 'react';
import { Award, CheckCircle2, Compass, Handshake, LineChart, ShieldAlert } from 'lucide-react';
import { ACHIEVEMENTS, IMPACT_SECTIONS } from '../data/siteData';
import { PageHero } from '../components/PageHero';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Badge } from '../components/ui/Badge';
import { Reveal, PageTransition } from '../components/ui/MotionPrimitives';
import { CtaBand } from '../components/CtaBand';

const roadmapIcons = {
  'research-progress': Compass,
  'model-performance': LineChart,
  'healthcare-impact': CheckCircle2,
  partnerships: Handshake,
  milestones: Award,
};

const statusBadge = {
  'Placeholder — Pending Verification': 'amber' as const,
  'In Planning': 'medical' as const,
  'Open for Collaboration': 'cyan' as const,
};

export const ImpactPage: React.FC = () => (
  <PageTransition>
    <PageHero
      eyebrow="Impact & Achievements"
      breadcrumb="Impact & Achievements"
      title="Recognised Globally. Committed to Measurable Evidence."
      description="From Nigeria National First Place to the Global Grand Prize at the Huawei ICT Competition, ParaVision is building carefully toward rigorously evaluated real-world healthcare impact."
    />

    {/* ACHIEVEMENTS SHOWCASE */}
    <section className="py-20 bg-white border-b border-surface-border">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Awards & Recognition"
          title="Huawei ICT Competition Honours"
          description="Verified competition milestones earned for proposing an accessible AI-powered digital microscopy solution targeting malaria and intestinal parasite detection."
          className="mb-12"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <Reveal className="lg:col-span-5">
            <div className="rounded-panel overflow-hidden bg-navy border border-surface-border shadow-cardHover">
              <img
                src="./images/innovation-trophy.jpg"
                alt="Faceted optical crystal global innovation award trophy illuminated in deep navy and cyan light"
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="p-6 text-white">
                <p className="text-xs font-semibold uppercase tracking-wider text-cyanTech">
                  Historic Innovation Milestone
                </p>
                <p className="text-sm text-slate-300 leading-relaxed mt-2">
                  Developed by an all-female Nigerian student team competing against leading
                  university innovators from over 100 countries and regions at the 10th Huawei ICT
                  Competition Global Finals in Shenzhen.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-7 space-y-5">
            {ACHIEVEMENTS.map((award, idx) => (
              <Reveal key={award.id} delay={idx * 0.08}>
                <article className="rounded-card bg-surface-muted border border-surface-border p-6 sm:p-7 hover:bg-white hover:shadow-cardHover transition-all">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant={award.tier === 'Global' ? 'navy' : 'medical'}>
                        {award.tier} Stage
                      </Badge>
                      <span className="text-xs font-medium text-charcoal-subtle">
                        {award.highlight}
                      </span>
                    </div>
                    <Award
                      className={`w-5 h-5 ${
                        award.tier === 'Global' ? 'text-medical' : 'text-cyanTech-dark'
                      }`}
                    />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-navy">
                    {award.title}{' '}
                    <span className="text-medical font-semibold">— {award.subtitle}</span>
                  </h3>
                  <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-subtle mt-1">
                    {award.organization}
                  </p>
                  <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed mt-3">
                    {award.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* HONEST PLACEHOLDER SECTIONS FOR PROGRESS, PERFORMANCE, IMPACT, PARTNERSHIPS, MILESTONES */}
    <section className="py-20 bg-surface-muted">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <SectionHeader
            eyebrow="Progress & Accountability"
            title="Evidence, Partnerships & Development Roadmap"
            description="Dedicated frameworks ready for verified updates as ParaVision advances through structured research and institutional collaboration."
          />
          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-amber-50 border border-amber-200 text-xs font-medium text-amber-900 shrink-0">
            <ShieldAlert className="w-4 h-4 shrink-0" />
            <span>Zero fabricated performance metrics or partnerships</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {IMPACT_SECTIONS.map((item, idx) => {
            const Icon = roadmapIcons[item.id as keyof typeof roadmapIcons] ?? Compass;
            return (
              <Reveal key={item.id} delay={idx * 0.05}>
                <div className="h-full rounded-card bg-white border border-surface-border p-6 shadow-card flex flex-col">
                  <div className="flex items-start justify-between gap-3 mb-5">
                    <div className="w-11 h-11 rounded-xl bg-medical-light text-medical flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <Badge variant={statusBadge[item.status]}>{item.status}</Badge>
                  </div>
                  <h3 className="font-display text-lg font-bold text-navy mb-2">{item.title}</h3>
                  <p className="text-sm text-charcoal-muted leading-relaxed flex-1">
                    {item.description}
                  </p>
                  <div className="mt-5 pt-4 border-t border-dashed border-surface-border">
                    <p className="text-xs italic text-charcoal-subtle leading-relaxed">
                      {item.placeholderNote}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>

    <CtaBand
      eyebrow="Become a Partner"
      title="Support Clinical Validation & Pilot Studies"
      description="We are looking to connect with diagnostic laboratories, hospitals, funders, and academic reviewers committed to rigorous evidence."
      primaryLabel="Explore Partnerships"
      primaryTo="/contact"
      secondaryLabel="View Research & Innovation"
      secondaryTo="/research"
    />
  </PageTransition>
);
