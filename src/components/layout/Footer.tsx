import React from 'react';
import { Scale, GraduationCap } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-auto border-t border-border bg-surface/80 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-text-secondary">
        <div className="flex items-center gap-2.5">
          <div className="w-5 h-5 rounded bg-primary/10 text-primary flex items-center justify-center">
            <Scale className="w-3 h-3" />
          </div>
          <span className="font-semibold text-text-primary">LegalLens</span>
          <span className="text-border-dark">•</span>
          <span className="inline-flex items-center gap-1">
            <GraduationCap className="w-3.5 h-3.5 text-text-muted" />
            CSET 346 — Natural Language Processing
          </span>
          <span className="text-border-dark">•</span>
          <span>Bennett University</span>
        </div>

        <div className="text-center md:text-right max-w-xl text-[11px] leading-relaxed text-text-secondary">
          <strong className="text-text-primary font-medium">Research Support Prototype:</strong> This software is an academic NLP evaluation project and does not offer legal advice or determine legal outcomes.
        </div>
      </div>
    </footer>
  );
};
