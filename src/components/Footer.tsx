import React from 'react';
import { Link } from 'react-router-dom';
import { Award, Mail, MapPin, ShieldCheck } from 'lucide-react';
import { BRAND } from '../data/siteData';
import { BrandMark } from './BrandMark';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy text-slate-300 border-t border-white/10">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" aria-label="ParaVision Home" className="inline-block">
              <BrandMark variant="light" className="w-10 h-10" subtitle="AI Diagnostics Initiative" />
            </Link>
            <p className="text-sm leading-relaxed text-slate-300/90 max-w-sm">
              {BRAND.tagline} Combining artificial intelligence, computer vision, and digital
              microscopy to support healthcare professionals in identifying malaria and intestinal
              parasites.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-cyanTech">
              <Award className="w-3.5 h-3.5 shrink-0" />
              <span>Huawei ICT Competition Global Grand Prize — Innovation Track</span>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-sm font-semibold text-white uppercase tracking-wider">
              Initiative
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/about' },
                { label: 'The Problem', to: '/problem' },
                { label: 'Impact & Awards', to: '/impact' },
                { label: 'Our Team', to: '/team' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-slate-300/85 hover:text-cyanTech transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-semibold text-white uppercase tracking-wider">
              Platform & Science
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Our Solution', to: '/solution' },
                { label: 'How It Works', to: '/solution#how-it-works' },
                { label: 'Our Technology', to: '/technology' },
                { label: 'System Architecture', to: '/technology#architecture' },
                { label: 'Research & Innovation', to: '/research' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-slate-300/85 hover:text-cyanTech transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-semibold text-white uppercase tracking-wider">
              Connect
            </h3>
            <ul className="space-y-3 text-sm text-slate-300/90">
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-cyanTech mt-0.5 shrink-0" />
                <span>[contact@paravision-placeholder.org]</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-cyanTech mt-0.5 shrink-0" />
                <span>Nigeria & Sub-Saharan Africa Focus</span>
              </li>
            </ul>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center mt-2 px-4 py-2.5 rounded-xl bg-medical text-white text-sm font-semibold hover:bg-medical-hover transition-colors"
            >
              Partner With ParaVision
            </Link>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-start sm:items-center gap-2 max-w-2xl">
            <ShieldCheck className="w-4 h-4 text-cyanTech shrink-0 mt-0.5 sm:mt-0" />
            <p className="leading-relaxed">
              Scientific responsibility notice: ParaVision is a research-driven diagnostic support
              initiative designed to assist qualified healthcare professionals. It does not replace
              clinical judgement, nor is it marketed as a certified standalone clinical device.
            </p>
          </div>
          <p className="whitespace-nowrap">© {year} ParaVision Initiative. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
