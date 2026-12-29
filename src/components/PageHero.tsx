import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumb: string;
  children?: React.ReactNode;
}

export const PageHero: React.FC<PageHeroProps> = ({
  eyebrow,
  title,
  description,
  breadcrumb,
  children,
}) => (
  <section className="relative bg-navy text-white overflow-hidden">
    <div className="absolute inset-0 bg-grid-dark opacity-70" aria-hidden="true" />
    <div
      className="absolute -top-24 right-0 w-[520px] h-[520px] rounded-full bg-medical/20 blur-3xl pointer-events-none"
      aria-hidden="true"
    />
    <div
      className="absolute bottom-0 left-1/4 w-[380px] h-[220px] rounded-full bg-cyanTech/10 blur-3xl pointer-events-none"
      aria-hidden="true"
    />

    <div className="relative max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-medium text-slate-400 mb-6">
        <Link to="/" className="hover:text-white transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
        <span className="text-cyanTech">{breadcrumb}</span>
      </nav>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-3xl"
      >
        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-cyanTech mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-cyanTech" />
          {eyebrow}
        </span>
        <h1 className="font-display text-3xl sm:text-5xl font-bold leading-[1.1] tracking-tight text-white text-balance">
          {title}
        </h1>
        <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
          {description}
        </p>
        {children && <div className="mt-8">{children}</div>}
      </motion.div>
    </div>
  </section>
);
