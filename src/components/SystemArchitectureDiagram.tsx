import React, { useState } from 'react';
import {
  Camera,
  Cpu,
  Layers,
  MonitorCheck,
  ArrowRight,
  Cloud,
  Server,
  Info,
} from 'lucide-react';
import { motion } from 'framer-motion';

interface ArchStage {
  id: string;
  step: string;
  title: string;
  shortLabel: string;
  icon: React.FC<{ className?: string }>;
  components: string[];
  description: string;
  deploymentNote: string;
}

const STAGES: ArchStage[] = [
  {
    id: 'acquisition',
    step: '01',
    title: 'Image Acquisition',
    shortLabel: 'Optical Input',
    icon: Camera,
    components: ['Digital Microscopy Optics', 'Standardised Camera Sensor', 'Slide Field Capture'],
    description:
      'Brightfield microscopic views of stained blood smears or intestinal parasitology slides are converted into consistent digital image frames ready for local processing.',
    deploymentNote: 'Core hardware interface — prototype optical workflow',
  },
  {
    id: 'processing',
    step: '02',
    title: 'Image Processing',
    shortLabel: 'Pre-Processing',
    icon: Layers,
    components: ['Illumination Normalisation', 'Contrast & Noise Filtering', 'Quality Gate Checks'],
    description:
      'Computer vision pre-processing standardises brightness, sharpness, and colour balance to handle real-world microscope and staining variation before model evaluation.',
    deploymentNote: 'Active software R&D pipeline',
  },
  {
    id: 'inference',
    step: '03',
    title: 'Edge AI Inference',
    shortLabel: 'AI Engine',
    icon: Cpu,
    components: ['Ascend 310B4 (Target NPU)', 'Orange Pi AIPro Host', 'MindSpore Runtime', 'openEuler OS'],
    description:
      'Optimised deep learning models evaluate candidate cellular and morphological structures locally on edge compute hardware, targeting low-connectivity operation.',
    deploymentNote: 'Target edge architecture — prototype integration',
  },
  {
    id: 'presentation',
    step: '04',
    title: 'Result Presentation',
    shortLabel: 'Clinician Review',
    icon: MonitorCheck,
    components: ['Annotated Micrograph View', 'Candidate Region Flags', 'Summary Support Report'],
    description:
      'An intuitive interface surfaces visual evidence and structured summaries so qualified laboratory professionals can review, verify, and make informed diagnostic decisions.',
    deploymentNote: 'Human-in-the-loop diagnostic support interface',
  },
];

export const SystemArchitectureDiagram: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('inference');
  const activeStage = STAGES.find((s) => s.id === activeId) ?? STAGES[0];

  return (
    <div className="rounded-panel bg-navy text-white p-6 sm:p-8 lg:p-10 border border-white/10 overflow-hidden relative">
      <div className="absolute inset-0 bg-grid-dark opacity-50 pointer-events-none" aria-hidden="true" />

      <div className="relative z-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-cyanTech">
              Interactive System Architecture
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mt-1.5">
              End-to-End Diagnostic Support Pipeline
            </h3>
          </div>
          <p className="text-xs text-slate-300 bg-white/5 border border-white/10 rounded-full px-3.5 py-2 inline-flex items-center gap-2 self-start md:self-auto">
            <Info className="w-3.5 h-3.5 text-cyanTech shrink-0" />
            Select any stage to inspect its role & components
          </p>
        </div>

        {/* Pipeline nodes */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
          {STAGES.map((stage, idx) => {
            const Icon = stage.icon;
            const isActive = stage.id === activeId;
            return (
              <div key={stage.id} className="relative flex flex-col">
                <button
                  type="button"
                  onClick={() => setActiveId(stage.id)}
                  className={`text-left h-full rounded-2xl p-5 border transition-all duration-200 ${
                    isActive
                      ? 'bg-medical/20 border-cyanTech shadow-lg shadow-cyanTech/10'
                      : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/25'
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                        isActive ? 'bg-cyanTech text-navy' : 'bg-white/10 text-cyanTech'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-bold tabular-nums text-slate-400">
                      {stage.step}
                    </span>
                  </div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-cyanTech/90 mb-1">
                    {stage.shortLabel}
                  </p>
                  <p className="font-display text-base font-bold text-white leading-snug">
                    {stage.title}
                  </p>
                </button>
                {idx < STAGES.length - 1 && (
                  <div
                    className="hidden md:flex absolute -right-3 top-1/2 -translate-y-1/2 z-20 w-6 h-6 rounded-full bg-navy-light border border-cyanTech/40 items-center justify-center text-cyanTech"
                    aria-hidden="true"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Supporting development layer */}
        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl bg-white/[0.04] border border-dashed border-white/20 p-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-medical/25 text-cyanTech flex items-center justify-center shrink-0">
              <Cloud className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-cyanTech">
                Off-Device Training & Experiment Layer
              </p>
              <p className="text-sm text-slate-200 mt-0.5">
                Huawei ModelArts + MindSpore training pipeline feeds optimised model weights downstream.
              </p>
            </div>
          </div>
          <div className="rounded-2xl bg-white/[0.04] border border-dashed border-white/20 p-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-medical/25 text-cyanTech flex items-center justify-center shrink-0">
              <Server className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-cyanTech">
                System Foundation & Local Stewardship
              </p>
              <p className="text-sm text-slate-200 mt-0.5">
                openEuler OS architecture designed for reliable, low-connectivity edge deployment concepts.
              </p>
            </div>
          </div>
        </div>

        {/* Detail panel */}
        <motion.div
          key={activeStage.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="mt-6 rounded-2xl bg-white text-charcoal p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
        >
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-medical bg-medical-light px-2.5 py-1 rounded-full">
                Stage {activeStage.step}
              </span>
              <span className="text-xs font-medium text-charcoal-subtle">
                {activeStage.deploymentNote}
              </span>
            </div>
            <h4 className="font-display text-xl font-bold text-navy">{activeStage.title}</h4>
            <p className="mt-2 text-sm text-charcoal-muted leading-relaxed">
              {activeStage.description}
            </p>
          </div>
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-subtle mb-3">
              Key Layer Components
            </p>
            <div className="flex flex-wrap gap-2">
              {activeStage.components.map((comp) => (
                <span
                  key={comp}
                  className="px-3 py-1.5 rounded-lg bg-surface-muted border border-surface-border text-xs font-medium text-navy"
                >
                  {comp}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
