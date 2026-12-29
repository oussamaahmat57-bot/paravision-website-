import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Reveal } from './ui/MotionPrimitives';

interface CtaBandProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryTo?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
}

export const CtaBand: React.FC<CtaBandProps> = ({
  eyebrow = 'Collaborate With Us',
  title = 'Help Advance Accessible Intelligent Diagnostics',
  description = 'We welcome conversations with hospitals, diagnostic laboratories, academic researchers, technology partners, and global health organisations interested in responsible AI microscopy.',
  primaryLabel = 'Start a Conversation',
  primaryTo = '/contact',
  secondaryLabel = 'Explore Research',
  secondaryTo = '/research',
}) => (
  <section className="py-16 lg:py-24 bg-white">
    <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
      <Reveal>
        <div className="relative rounded-panel bg-navy overflow-hidden px-6 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20">
          <div className="absolute inset-0 bg-grid-dark opacity-60" aria-hidden="true" />
          <div
            className="absolute -right-24 -top-24 w-96 h-96 rounded-full bg-medical/30 blur-3xl pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="absolute -left-16 -bottom-20 w-72 h-72 rounded-full bg-cyanTech/20 blur-3xl pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-cyanTech mb-3">
                <span className="w-1.5 h-1.5 rounded-full bg-cyanTech" />
                {eyebrow}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white leading-[1.14] text-balance">
                {title}
              </h2>
              <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
                {description}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3.5 shrink-0">
              <Link
                to={primaryTo}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-medical text-white text-sm font-semibold hover:bg-medical-hover transition-colors shadow-lg shadow-medical/25"
              >
                {primaryLabel}
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to={secondaryTo}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 text-white border border-white/20 text-sm font-semibold hover:bg-white/15 transition-colors"
              >
                {secondaryLabel}
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);
