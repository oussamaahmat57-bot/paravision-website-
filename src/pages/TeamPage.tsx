import React, { useState } from 'react';
import { Info, UserRound } from 'lucide-react';
import { TEAM_GROUPS, TEAM_MEMBERS } from '../data/siteData';
import { PageHero } from '../components/PageHero';
import { Badge } from '../components/ui/Badge';
import { Reveal, PageTransition } from '../components/ui/MotionPrimitives';
import { CtaBand } from '../components/CtaBand';

export const TeamPage: React.FC = () => {
  const [selectedGroup, setSelectedGroup] = useState<string>('All');

  const visibleGroups =
    selectedGroup === 'All'
      ? [...TEAM_GROUPS]
      : TEAM_GROUPS.filter((g) => g === selectedGroup);

  return (
    <PageTransition>
      <PageHero
        eyebrow="Our Team"
        breadcrumb="Our Team"
        title="Multidisciplinary Innovators Advancing Diagnostic Access"
        description="ParaVision brings together capabilities across leadership, AI and machine learning, embedded hardware engineering, software development, and academic mentorship."
      />

      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Placeholder transparency notice */}
          <div className="rounded-2xl bg-medical-light/60 border border-medical-soft p-4 sm:p-5 mb-10 flex items-start gap-3 text-sm text-navy">
            <Info className="w-5 h-5 text-medical shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong>Profile Placeholders:</strong> Individual contributor names, photographs, and
              approved biographies are currently represented as placeholders and will be published
              here once confirmed by the ParaVision team.
            </p>
          </div>

          {/* Filter pills */}
          <div className="flex flex-wrap gap-2 mb-12" role="tablist" aria-label="Filter team by discipline">
            {['All', ...TEAM_GROUPS].map((group) => {
              const isActive = selectedGroup === group;
              return (
                <button
                  key={group}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedGroup(group)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-colors ${
                    isActive
                      ? 'bg-navy text-white border-navy'
                      : 'bg-white text-charcoal-muted border-surface-border hover:border-medical/40 hover:text-navy'
                  }`}
                >
                  {group}
                </button>
              );
            })}
          </div>

          {/* Grouped team cards */}
          <div className="space-y-14">
            {visibleGroups.map((group) => {
              const members = TEAM_MEMBERS.filter((m) => m.group === group);
              return (
                <div key={group}>
                  <div className="flex items-center justify-between gap-4 pb-4 mb-6 border-b border-surface-border">
                    <h2 className="font-display text-2xl font-bold text-navy">{group}</h2>
                    <Badge variant="neutral">{members.length} Profile{members.length > 1 ? 's' : ''}</Badge>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {members.map((member, idx) => (
                      <Reveal key={member.id} delay={idx * 0.05}>
                        <article className="h-full rounded-card bg-surface-muted/60 border border-surface-border p-6 hover:bg-white hover:shadow-cardHover transition-all flex flex-col">
                          <div className="flex items-center gap-4 mb-5">
                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-navy to-navy-slate text-cyanTech flex flex-col items-center justify-center shrink-0 border border-white/10 shadow-sm">
                              <UserRound className="w-6 h-6 mb-0.5 opacity-90" />
                              <span className="text-[10px] font-bold tracking-wider">
                                {member.initials}
                              </span>
                            </div>
                            <div>
                              <Badge variant="amber" className="mb-1.5">
                                Placeholder
                              </Badge>
                              <h3 className="font-display text-base font-bold text-navy leading-snug">
                                {member.name}
                              </h3>
                              <p className="text-xs font-semibold text-medical mt-0.5">
                                {member.role}
                              </p>
                            </div>
                          </div>

                          <p className="text-sm text-charcoal-muted leading-relaxed flex-1">
                            {member.bio}
                          </p>

                          <div className="mt-5 pt-4 border-t border-surface-border text-[11px] font-medium text-charcoal-subtle">
                            Group: {member.group}
                          </div>
                        </article>
                      </Reveal>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Collaborate & Advise"
        title="Join Our Advisory or Research Network"
        description="We welcome inquiries from clinical parasitologists, AI researchers, embedded engineers, and institutional mentors interested in supporting ParaVision."
        primaryLabel="Get in Touch"
        primaryTo="/contact"
        secondaryLabel="Explore Our Mission"
        secondaryTo="/about"
      />
    </PageTransition>
  );
};
