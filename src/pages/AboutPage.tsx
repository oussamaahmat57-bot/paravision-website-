import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Eye, HeartHandshake, Microscope, ShieldCheck, Target } from 'lucide-react';
import { BRAND } from '../data/siteData';
import { PageHero } from '../components/PageHero';
import { SectionHeader } from '../components/ui/SectionHeader';
import { Reveal, PageTransition } from '../components/ui/MotionPrimitives';
import { CtaBand } from '../components/CtaBand';

const PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Scientific Responsibility',
    description:
      'We position AI as a decision-support assistant for trained clinicians—never a replacement—and refrain from publishing unverified accuracy claims.',
  },
  {
    icon: HeartHandshake,
    title: 'Equitable Accessibility',
    description:
      'Every architectural decision considers rural clinics, intermittent connectivity, and resource-constrained laboratory budgets.',
  },
  {
    icon: Microscope,
    title: 'Workflow Alignment',
    description:
      'Rather than disrupting clinical parasitology protocols, ParaVision complements established staining and brightfield microscopy practices.',
  },
  {
    icon: Compass,
    title: 'Open Research Spirit',
    description:
      'We seek collaborative evaluation with hospitals, universities, and global health organisations to guide responsible validation.',
  },
];

export const AboutPage: React.FC = () => (
  <PageTransition>
    <PageHero
      eyebrow="About ParaVision"
      breadcrumb="About Us"
      title="Purpose-Built AI for Accessible Parasitic Diagnostics"
      description="ParaVision is an AI-powered medical diagnostic technology initiative combining computer vision and digital microscopy to support healthcare professionals in underserved communities."
    />

    {/* WHAT & WHY */}
    <section className="py-20 bg-white">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-6 space-y-6">
            <SectionHeader
              eyebrow="Who We Are"
              title="Why ParaVision Was Developed"
              description="In communities where malaria and intestinal parasite infections remain major public health challenges, accurate microscopy is essential—yet often constrained by specialist shortages, heavy workloads, and limited equipment."
            />
            <p className="text-base text-charcoal-muted leading-relaxed">
              ParaVision was initiated to explore how modern artificial intelligence, computer
              vision, and compact edge computing can help bridge that diagnostic gap. By digitising
              microscopic views and highlighting candidate parasitic structures for professional
              review, the platform aims to strengthen consistency and turnaround time where
              diagnostic infrastructure is stretched thinnest.
            </p>
            <p className="text-base text-charcoal-muted leading-relaxed">
              Recognised with the Global Grand Prize in the Innovation Track at the Huawei ICT
              Competition, ParaVision reflects a broader commitment to responsible HealthTech
              innovation driven from Africa for global underserved communities.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="rounded-panel overflow-hidden border border-surface-border shadow-cardHover">
              <img
                src="./images/hero-microscopy.jpg"
                alt="Modern clinical digital microscope beside a laboratory diagnostic display screen"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>

    {/* MISSION & VISION */}
    <section className="py-20 bg-surface-muted border-y border-surface-border">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Reveal>
            <div className="h-full rounded-panel bg-navy text-white p-8 sm:p-10 border border-white/10 relative overflow-hidden">
              <div className="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-medical/25 blur-2xl" aria-hidden="true" />
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-2xl bg-medical/30 border border-cyanTech/40 text-cyanTech flex items-center justify-center mb-6">
                  <Target className="w-6 h-6" />
                </div>
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-cyanTech">
                  Our Mission
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mt-2">
                  Accessible Intelligent Diagnostics
                </h2>
                <p className="mt-4 text-base text-slate-300 leading-relaxed">{BRAND.mission}</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="h-full rounded-panel bg-white p-8 sm:p-10 border border-surface-border shadow-card">
              <div className="w-12 h-12 rounded-2xl bg-medical-light text-medical flex items-center justify-center mb-6">
                <Eye className="w-6 h-6" />
              </div>
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-medical">
                Our Vision
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy mt-2">
                Health Equity Without Boundaries
              </h2>
              <p className="mt-4 text-base text-charcoal-muted leading-relaxed">{BRAND.vision}</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>

    {/* COMMITMENT TO UNDERSERVED COMMUNITIES */}
    <section className="py-20 bg-white">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          align="center"
          eyebrow="Guiding Principles"
          title="Committed to Resource-Constrained Healthcare Environments"
          description="Advanced medical AI only creates meaningful impact when it is designed for real-world clinical settings—not solely well-funded urban hospitals."
          className="mb-14"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <Reveal key={pillar.title} delay={idx * 0.06}>
                <div className="h-full rounded-card bg-surface-muted/70 border border-surface-border p-6 hover:bg-white hover:shadow-cardHover transition-all">
                  <div className="w-11 h-11 rounded-xl bg-white border border-surface-border text-medical flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-navy mb-2">{pillar.title}</h3>
                  <p className="text-sm text-charcoal-muted leading-relaxed">{pillar.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/problem"
            className="inline-flex items-center gap-2 text-sm font-semibold text-medical hover:text-medical-hover transition-colors"
          >
            Read about the diagnostic problem we address
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>

    <CtaBand
      title="Join Us in Building Responsible Diagnostic Technology"
      description="We are actively connecting with clinicians, parasitologists, research institutions, and technology partners aligned with accessible global health."
    />
  </PageTransition>
);
