import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, Cpu, ShieldAlert, Microscope, CheckCircle2 } from 'lucide-react';

type SampleMode = 'malaria' | 'intestinal';

const SAMPLE_MODES: Record<
  SampleMode,
  {
    label: string;
    image: string;
    alt: string;
    imgClass: string;
    modality: string;
    target: string;
    stageLabel: string;
    note: string;
    markers: { top: string; left: string; size: string; tag: string }[];
  }
> = {
  malaria: {
    label: 'Malaria Smear',
    image: './images/malaria-smear.jpg',
    alt: 'Brightfield Giemsa-stained thin blood smear showing red blood cells and ring-form trophozoite morphology',
    imgClass: 'scale-[1.3] object-center',
    modality: 'Brightfield · Thin Blood Smear',
    target: 'Plasmodium ring-form morphology',
    stageLabel: 'Candidate ROI Highlighting (Preview)',
    note: 'Visualises how ParaVision flags regions of interest for microscopist verification.',
    markers: [
      { top: '59.9%', left: '37.1%', size: 'w-12 h-12', tag: 'ROI-1' },
      { top: '52.6%', left: '53.2%', size: 'w-11 h-11', tag: 'ROI-2' },
      { top: '70.2%', left: '51.6%', size: 'w-11 h-11', tag: 'ROI-3' },
      { top: '40.3%', left: '59.5%', size: 'w-12 h-12', tag: 'ROI-4' },
    ],
  },
  intestinal: {
    label: 'Intestinal Parasite',
    image: './images/intestinal-slide.jpg',
    alt: 'Brightfield wet-mount clinical parasitology microscopy slide showing an oval helminth egg morphology',
    imgClass: 'scale-[1.12] object-center',
    modality: 'Brightfield · Wet-Mount Slide',
    target: 'Soil-transmitted helminth morphology',
    stageLabel: 'Morphological Focus View (Preview)',
    note: 'Supports structured visual inspection alongside standard stool microscopy protocols.',
    markers: [{ top: '48.5%', left: '49.5%', size: 'w-32 h-36 sm:w-36 sm:h-44', tag: 'ROI-1' }],
  },
};

export const HeroDiagnosticPreview: React.FC = () => {
  const [mode, setMode] = useState<SampleMode>('malaria');
  const [showOverlay, setShowOverlay] = useState(true);
  const current = SAMPLE_MODES[mode];

  return (
    <div className="relative rounded-panel bg-navy p-3 sm:p-4 shadow-2xl shadow-navy/25 border border-navy-slate">
      {/* Window header */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-2 pb-3 border-b border-white/10">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-medical/30 border border-cyanTech/40 flex items-center justify-center text-cyanTech">
            <Microscope className="w-4 h-4" />
          </div>
          <div>
            <p className="text-xs font-semibold text-white leading-tight">
              ParaVision Review Interface
            </p>
            <p className="text-[11px] text-slate-400 leading-tight">{current.modality}</p>
          </div>
        </div>

        {/* Toggle pills */}
        <div
          className="inline-flex rounded-lg bg-white/5 p-1 border border-white/10"
          role="tablist"
          aria-label="Select sample microscopy preview"
        >
          {(['malaria', 'intestinal'] as SampleMode[]).map((key) => {
            const isActive = mode === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setMode(key)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all ${
                  isActive
                    ? 'bg-medical text-white shadow-sm'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {SAMPLE_MODES[key].label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Microscopy Viewport */}
      <div className="relative mt-3 aspect-[4/3] rounded-2xl overflow-hidden bg-navy-deep border border-white/10">
        <AnimatePresence mode="wait">
          <motion.img
            key={mode}
            src={current.image}
            alt={current.alt}
            initial={{ opacity: 0.4, scale: 1.02 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0.4 }}
            transition={{ duration: 0.35 }}
            className={`w-full h-full object-cover ${current.imgClass}`}
          />
        </AnimatePresence>

        {/* Subtle optical reticle */}
        <div
          className="pointer-events-none absolute inset-0 border border-white/15 rounded-2xl"
          aria-hidden="true"
        >
          <div className="absolute top-3 left-3 w-5 h-5 border-t-2 border-l-2 border-cyanTech/80 rounded-tl" />
          <div className="absolute top-3 right-3 w-5 h-5 border-t-2 border-r-2 border-cyanTech/80 rounded-tr" />
          <div className="absolute bottom-3 left-3 w-5 h-5 border-b-2 border-l-2 border-cyanTech/80 rounded-bl" />
          <div className="absolute bottom-3 right-3 w-5 h-5 border-b-2 border-r-2 border-cyanTech/80 rounded-br" />
        </div>

        {/* Interactive ROI highlight overlay */}
        {showOverlay && (
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            {current.markers.map((marker) => (
              <div
                key={`${mode}-${marker.tag}`}
                style={{ top: marker.top, left: marker.left, transform: 'translate(-50%, -50%)' }}
                className="absolute"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.88 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className={`relative ${marker.size} rounded-xl border-2 border-cyanTech bg-cyanTech/10 shadow-[0_0_20px_rgba(0,180,216,0.35)]`}
                >
                  <span className="absolute -top-5 left-0 px-1.5 py-0.5 rounded bg-navy/95 border border-cyanTech/60 text-[9px] font-bold text-cyanTech tracking-wider whitespace-nowrap leading-none">
                    {marker.tag}
                  </span>
                </motion.div>
              </div>
            ))}

            {/* Subtle horizontal scan beam */}
            <motion.div
              animate={{ y: ['0%', '420%'] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'linear' }}
              className="absolute left-0 right-0 top-0 h-16 bg-gradient-to-b from-transparent via-cyanTech/15 to-cyanTech/40 border-b border-cyanTech/50 opacity-50"
            />
          </div>
        )}

        {/* Top-left honest preview pill */}
        <div className="absolute top-3.5 left-10 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-navy/85 backdrop-blur-md border border-white/15 text-[10px] font-semibold text-white">
          <span className="w-1.5 h-1.5 rounded-full bg-cyanTech animate-pulse" />
          Illustrative Preview
        </div>

        {/* Overlay toggle button */}
        <button
          type="button"
          onClick={() => setShowOverlay((v) => !v)}
          className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-navy/90 backdrop-blur-md border border-white/20 text-[11px] font-semibold text-white hover:bg-medical transition-colors"
        >
          <Eye className="w-3.5 h-3.5 text-cyanTech" />
          {showOverlay ? 'Hide AI Overlay' : 'Show AI Overlay'}
        </button>
      </div>

      {/* Status footer bar */}
      <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        <div className="rounded-xl bg-white/[0.05] border border-white/10 px-3 py-2.5">
          <p className="text-[10px] uppercase tracking-wider text-slate-400 flex items-center gap-1">
            <Cpu className="w-3 h-3 text-cyanTech" /> Architecture Target
          </p>
          <p className="text-xs font-semibold text-white mt-0.5">Ascend 310B4 · Edge</p>
        </div>
        <div className="rounded-xl bg-white/[0.05] border border-white/10 px-3 py-2.5">
          <p className="text-[10px] uppercase tracking-wider text-slate-400 flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3 text-cyanTech" /> Workflow Role
          </p>
          <p className="text-xs font-semibold text-white mt-0.5">Clinician Review Support</p>
        </div>
        <div className="rounded-xl bg-white/[0.05] border border-white/10 px-3 py-2.5">
          <p className="text-[10px] uppercase tracking-wider text-slate-400 flex items-center gap-1">
            <ShieldAlert className="w-3 h-3 text-cyanTech" /> Data Notice
          </p>
          <p className="text-xs font-semibold text-white mt-0.5">Concept Visual Only</p>
        </div>
      </div>

      {/* Non-overlapping scientific principle footer */}
      <div className="mt-3 rounded-xl bg-white px-4 py-2.5 flex items-center justify-between gap-3 border border-surface-border">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-medical-light text-medical flex items-center justify-center shrink-0">
            <ShieldAlert className="w-4 h-4" />
          </div>
          <p className="text-[11px] font-semibold text-navy">
            Human-in-the-Loop{' '}
            <span className="font-normal text-charcoal-subtle">
              — Assisting, never replacing, qualified specialists
            </span>
          </p>
        </div>
        <span className="hidden sm:inline text-[10px] font-semibold uppercase tracking-wider text-medical whitespace-nowrap">
          Decision Support
        </span>
      </div>
    </div>
  );
};
