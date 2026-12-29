import React from 'react';
import { ArrowRight, ArrowDown, BrainCircuit, FileCheck2, FlaskConical, Microscope } from 'lucide-react';
import { WORKFLOW_STEPS } from '../data/siteData';
import { Reveal } from './ui/MotionPrimitives';

const iconMap = {
  flask: FlaskConical,
  microscope: Microscope,
  brain: BrainCircuit,
  fileCheck: FileCheck2,
};

interface HowItWorksDiagramProps {
  compact?: boolean;
}

export const HowItWorksDiagram: React.FC<HowItWorksDiagramProps> = ({ compact = false }) => {
  return (
    <div className="relative">
      {/* Desktop connecting rail */}
      <div
        className="hidden lg:block absolute top-[54px] left-[10%] right-[10%] h-px bg-gradient-to-r from-medical/20 via-cyanTech/60 to-medical/20"
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-5 lg:gap-6 relative">
        {WORKFLOW_STEPS.map((item, idx) => {
          const Icon = iconMap[item.icon];
          const isLast = idx === WORKFLOW_STEPS.length - 1;

          return (
            <Reveal key={item.step} delay={idx * 0.08} className="relative flex flex-col">
              <div className="group h-full rounded-card bg-white border border-surface-border p-6 shadow-card hover:shadow-cardHover hover:border-medical/30 transition-all duration-300 flex flex-col">
                <div className="flex items-center justify-between mb-6">
                  <div className="relative z-10 w-13 h-13 p-3 rounded-2xl bg-navy text-cyanTech flex items-center justify-center group-hover:bg-medical group-hover:text-white transition-colors duration-300">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="font-display text-sm font-bold text-medical bg-medical-light px-3 py-1 rounded-full tabular-nums">
                    {item.step}
                  </span>
                </div>

                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal-subtle mb-1.5">
                  {item.label}
                </span>
                <h3 className="font-display text-lg font-bold text-navy mb-2.5">{item.title}</h3>
                <p className="text-sm text-charcoal-muted leading-relaxed flex-1">
                  {item.description}
                </p>

                {!compact && (
                  <p className="mt-4 pt-4 border-t border-surface-border text-xs text-charcoal-subtle leading-relaxed">
                    {item.technicalNote}
                  </p>
                )}
              </div>

              {/* Arrow connectors */}
              {!isLast && (
                <>
                  <div
                    className="hidden lg:flex absolute -right-4 top-[42px] z-20 w-7 h-7 rounded-full bg-white border border-surface-border items-center justify-center text-medical shadow-sm"
                    aria-hidden="true"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                  <div
                    className="flex lg:hidden justify-center my-2 text-medical/70"
                    aria-hidden="true"
                  >
                    <ArrowDown className="w-5 h-5" />
                  </div>
                </>
              )}
            </Reveal>
          );
        })}
      </div>
    </div>
  );
};
