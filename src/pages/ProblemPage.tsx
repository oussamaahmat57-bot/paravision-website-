import React from 'react';
import {
  Building2,
  Clock,
  ExternalLink,
  Microscope,
  Scale,
  Users,
  Info,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  Cell,
  LabelList,
} from 'recharts';
import {
  MALARIA_REGIONAL_DATA,
  PROBLEM_CHALLENGES,
  VERIFIED_STATS,
  WORKFORCE_THRESHOLD_DATA,
} from '../data/siteData';
import { PageHero } from '../components/PageHero';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Reveal, PageTransition } from '../components/ui/MotionPrimitives';
import { CtaBand } from '../components/CtaBand';

const challengeIcons = {
  building: Building2,
  users: Users,
  microscope: Microscope,
  clock: Clock,
  scale: Scale,
};

export const ProblemPage: React.FC = () => (
  <PageTransition>
    <PageHero
      eyebrow="The Problem"
      breadcrumb="The Problem"
      title="Conventional Parasite Diagnostics Face Persistent Bottlenecks"
      description="Examining malaria and intestinal parasites through manual microscopy remains vital—yet underserved communities face acute gaps in laboratory infrastructure, specialist staffing, and timely access."
    />

    {/* VERIFIED STATS */}
    <section className="py-16 lg:py-20 bg-white border-b border-surface-border">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-medical-light/60 border border-medical-soft p-4 sm:p-5 mb-10 flex items-start gap-3 text-sm text-navy">
          <Info className="w-5 h-5 text-medical shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong>Data Integrity Statement:</strong> All statistics presented on this page are
            sourced directly from published World Health Organization (WHO) reports and fact sheets.
            No estimated or unverified figures have been fabricated.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {VERIFIED_STATS.map((stat, idx) => (
            <Reveal key={stat.id} delay={idx * 0.05}>
              <div className="h-full rounded-card bg-surface-muted border border-surface-border p-6 flex flex-col">
                <p className="font-display text-4xl font-extrabold text-navy tabular-nums">
                  {stat.value}
                </p>
                <h2 className="font-display text-sm font-bold text-medical mt-2">{stat.label}</h2>
                <p className="text-sm text-charcoal-muted leading-relaxed mt-3 flex-1">
                  {stat.detail}
                </p>
                <a
                  href={stat.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 pt-3 border-t border-surface-border inline-flex items-center gap-1.5 text-[11px] font-medium text-charcoal-subtle hover:text-medical transition-colors"
                >
                  <span>{stat.source}</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    {/* INTERACTIVE VERIFIED DATA VISUALISATIONS */}
    <section className="py-20 bg-surface-muted border-b border-surface-border">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Verified WHO Data"
          title="Disproportionate Disease Burden & Workforce Deficit"
          description="Comparing the global concentration of malaria burden and health workforce capacity in the WHO African Region against published international benchmarks."
          className="mb-12"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Chart 1: Malaria Regional Share */}
          <Reveal>
            <div className="rounded-panel bg-white border border-surface-border p-6 sm:p-8 shadow-card h-full flex flex-col">
              <div className="mb-6">
                <h3 className="font-display text-xl font-bold text-navy">
                  Share of Global Malaria Burden (%)
                </h3>
                <p className="text-xs text-charcoal-subtle mt-1">
                  Source: WHO World Malaria Report (2025 data) — ~287M cases & ~634K deaths globally
                </p>
              </div>

              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={MALARIA_REGIONAL_DATA}
                    margin={{ top: 24, right: 16, left: -12, bottom: 8 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                    <XAxis
                      dataKey="region"
                      tick={{ fontSize: 12, fill: '#475569' }}
                      axisLine={{ stroke: '#CBD5E1' }}
                      tickLine={false}
                    />
                    <YAxis
                      unit="%"
                      domain={[0, 100]}
                      tick={{ fontSize: 12, fill: '#475569' }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      formatter={(value: number) => [`${value}%`, '']}
                      contentStyle={{
                        borderRadius: '12px',
                        border: '1px solid #E2E8F0',
                        fontSize: '12px',
                      }}
                    />
                    <Legend wrapperStyle={{ fontSize: '12px' }} />
                    <Bar dataKey="casesPct" name="Global Cases (%)" fill="#0066CC" radius={[6, 6, 0, 0]} maxBarSize={64}>
                      <LabelList dataKey="casesPct" position="top" formatter={(v: number) => `${v}%`} style={{ fontSize: 11, fontWeight: 600, fill: '#0A1628' }} />
                    </Bar>
                    <Bar dataKey="deathsPct" name="Global Deaths (%)" fill="#0A1628" radius={[6, 6, 0, 0]} maxBarSize={64}>
                      <LabelList dataKey="deathsPct" position="top" formatter={(v: number) => `${v}%`} style={{ fontSize: 11, fontWeight: 600, fill: '#0A1628' }} />
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <p className="text-xs text-charcoal-muted mt-4 leading-relaxed">
                Within the WHO African Region, children under 5 years of age account for
                approximately <strong>75%</strong> of all regional malaria deaths.
              </p>
            </div>
          </Reveal>

          {/* Chart 2: Health Workforce Threshold */}
          <Reveal delay={0.08}>
            <div className="rounded-panel bg-white border border-surface-border p-6 sm:p-8 shadow-card h-full flex flex-col">
              <div className="mb-6">
                <h3 className="font-display text-xl font-bold text-navy">
                  Core Health Worker Density (per 1,000 People)
                </h3>
                <p className="text-xs text-charcoal-subtle mt-1">
                  Source: WHO Regional Office for Africa — Physicians, nurses & midwives benchmark
                </p>
              </div>

              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={WORKFORCE_THRESHOLD_DATA}
                    margin={{ top: 24, right: 16, left: -12, bottom: 8 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                    <XAxis
                      dataKey="metric"
                      tick={{ fontSize: 12, fill: '#475569' }}
                      axisLine={{ stroke: '#CBD5E1' }}
                      tickLine={false}
                    />
                    <YAxis
                      domain={[0, 5]}
                      ticks={[0, 1, 2, 3, 4, 5]}
                      tick={{ fontSize: 12, fill: '#475569' }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      formatter={(value: number) => [`${value} per 1,000`, 'Density']}
                      contentStyle={{
                        borderRadius: '12px',
                        border: '1px solid #E2E8F0',
                        fontSize: '12px',
                      }}
                    />
                    <Bar dataKey="density" name="Workers per 1,000" radius={[6, 6, 0, 0]} maxBarSize={84}>
                      {WORKFORCE_THRESHOLD_DATA.map((entry) => (
                        <Cell key={entry.metric} fill={entry.fill} />
                      ))}
                      <LabelList dataKey="density" position="top" style={{ fontSize: 12, fontWeight: 700, fill: '#0A1628' }} />
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <p className="text-xs text-charcoal-muted mt-4 leading-relaxed">
                WHO projects a shortage of <strong>6.1 million</strong> health workers in Africa by
                2030. Laboratory personnel represent approximately <strong>10%</strong> of the
                established regional health workforce.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>

    {/* FIVE CORE DIAGNOSTIC CHALLENGES */}
    <section className="py-20 bg-white">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Systemic Barriers"
          title="Five Core Challenges in Conventional Microscopy"
          description="Understanding the operational realities faced by primary clinics and laboratories guides every aspect of ParaVision’s design."
          className="mb-12"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROBLEM_CHALLENGES.map((item, idx) => {
            const Icon = challengeIcons[item.icon];
            return (
              <Reveal key={item.id} delay={idx * 0.05}>
                <div className="h-full rounded-card bg-white border border-surface-border p-6 shadow-card flex flex-col">
                  <div className="w-11 h-11 rounded-xl bg-navy text-cyanTech flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-navy mb-2.5">{item.title}</h3>
                  <p className="text-sm text-charcoal-muted leading-relaxed mb-4">{item.summary}</p>
                  <ul className="space-y-2 mt-auto pt-4 border-t border-surface-border">
                    {item.details.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2 text-xs text-charcoal-muted">
                        <span className="w-1.5 h-1.5 rounded-full bg-medical mt-1.5 shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}

          {/* Parasitology context card */}
          <Reveal delay={0.25}>
            <div className="h-full rounded-card bg-navy text-white border border-navy-slate overflow-hidden flex flex-col">
              <div className="grid grid-cols-2 gap-px bg-white/10">
                <img
                  src="./images/malaria-smear.jpg"
                  alt="Brightfield Giemsa-stained malaria blood smear"
                  className="w-full h-36 object-cover scale-[1.2]"
                />
                <img
                  src="./images/intestinal-slide.jpg"
                  alt="Brightfield intestinal parasite microscopy slide"
                  className="w-full h-36 object-cover"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-cyanTech">
                    Microscopy Context
                  </span>
                  <h3 className="font-display text-lg font-bold text-white mt-1.5">
                    Dual Diagnostic Focus
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed mt-2">
                    Both malaria thin/thick blood smears and soil-transmitted helminth stool slides
                    require sustained visual concentration across complex cellular backgrounds.
                  </p>
                </div>
                <p className="text-[11px] text-slate-400 mt-4">
                  Illustrative brightfield reference micrographs.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>

    <CtaBand
      eyebrow="Our Approach"
      title="See How ParaVision Addresses These Challenges"
      description="Explore the core diagnostic-support capabilities and four-step workflow designed to assist frontline healthcare professionals."
      primaryLabel="Explore Our Solution"
      primaryTo="/solution"
      secondaryLabel="View Technology Stack"
      secondaryTo="/technology"
    />
  </PageTransition>
);
