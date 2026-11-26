import React from 'react';
import type { HighlightSpan } from '../../types/analysis';
import { Tooltip } from '../ui/Tooltip';

interface HighlightedTextViewerProps {
  label: string;
  sublabel?: string;
  text: string;
  spans?: HighlightSpan[];
  isOriginal?: boolean;
  language?: 'en' | 'hi';
}

export const HighlightedTextViewer: React.FC<HighlightedTextViewerProps> = ({
  label,
  sublabel,
  text,
  spans = [],
  isOriginal = true,
  language = 'en',
}) => {
  // Safe plain-text token/span renderer without HTML injection
  const renderContent = () => {
    if (!text) {
      return <span className="text-text-muted italic">No text provided.</span>;
    }

    if (!spans || spans.length === 0) {
      return (
        <span className={language === 'hi' ? 'font-devanagari text-base' : 'font-sans'}>
          {text}
        </span>
      );
    }

    // Sort spans by start index
    const sortedSpans = [...spans].sort((a, b) => a.start - b.end);

    const segments: React.ReactNode[] = [];
    let currentIndex = 0;

    sortedSpans.forEach((span, idx) => {
      // Validate boundaries
      const start = Math.max(0, Math.min(span.start, text.length));
      const end = Math.max(start, Math.min(span.end, text.length));

      // Append unhighlighted preceding text
      if (start > currentIndex) {
        segments.push(
          <span key={`plain-${currentIndex}`}>
            {text.slice(currentIndex, start)}
          </span>
        );
      }

      // Append highlighted span
      const highlightedText = text.slice(start, end);
      const spanElement = (
        <mark
          key={`highlight-${idx}`}
          className={`px-1 py-0.5 rounded cursor-help font-medium ${
            span.category === 'neutral'
              ? 'bg-primary-subtle text-primary border border-primary-border/60'
              : 'bg-status-amber-subtle text-status-amber border border-status-amber-border/70'
          }`}
        >
          {highlightedText}
        </mark>
      );

      if (span.explanation) {
        segments.push(
          <Tooltip key={`tooltip-${idx}`} content={span.explanation} position="top">
            {spanElement}
          </Tooltip>
        );
      } else {
        segments.push(spanElement);
      }

      currentIndex = end;
    });

    // Append remainder text
    if (currentIndex < text.length) {
      segments.push(
        <span key={`plain-${currentIndex}`}>
          {text.slice(currentIndex)}
        </span>
      );
    }

    return (
      <span className={language === 'hi' ? 'font-devanagari text-base' : 'font-sans'}>
        {segments}
      </span>
    );
  };

  return (
    <div className="bg-surface rounded-legal border border-border p-4 shadow-subtle flex flex-col">
      <div className="flex items-center justify-between pb-2 mb-2 border-b border-border text-xs">
        <div className="flex items-center gap-2">
          <span
            className={`w-2 h-2 rounded-full ${
              isOriginal ? 'bg-text-secondary' : 'bg-primary'
            }`}
          />
          <span className="font-semibold uppercase tracking-wider text-text-primary">
            {label}
          </span>
          {sublabel && <span className="text-text-muted">({sublabel})</span>}
        </div>
        <span className="text-[11px] font-mono text-text-muted">
          {spans.length > 0 ? `${spans.length} Highlighted Spans` : 'Raw Input View'}
        </span>
      </div>

      <div className="text-sm leading-relaxed text-text-primary min-h-[80px] p-2 rounded bg-surface-subtle/30 border border-border/50">
        {renderContent()}
      </div>

      <div className="mt-2 text-[10px] text-text-muted flex items-center justify-between">
        <span>
          {spans.length === 0
            ? 'Awaiting model token-level attention & entity alignment spans.'
            : 'Hover highlighted spans to inspect legal discrepancy rationale.'}
        </span>
        <span className="font-mono">{text.length} chars</span>
      </div>
    </div>
  );
};
