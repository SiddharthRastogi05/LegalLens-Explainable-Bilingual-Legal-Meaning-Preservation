import React, { useMemo, useState } from 'react';
import { GitCompare, Columns, AlignLeft, ShieldCheck } from 'lucide-react';

interface VisualDiffViewerProps {
  originalText: string;
  simplifiedText: string;
  language?: 'en' | 'hi';
}

interface DiffToken {
  type: 'common' | 'removed' | 'added';
  value: string;
}

/**
 * Clean word-level diff computer using Longest Common Subsequence (LCS).
 * Splits text into tokens while preserving punctuation and spacing.
 */
function computeWordDiff(textA: string, textB: string): DiffToken[] {
  if (!textA && !textB) return [];
  if (!textA) return [{ type: 'added', value: textB }];
  if (!textB) return [{ type: 'removed', value: textA }];

  // Tokenize while preserving whitespace/punctuation
  const tokenize = (str: string) => str.match(/\S+|\s+/g) || [];
  const tokensA = tokenize(textA);
  const tokensB = tokenize(textB);

  const m = tokensA.length;
  const n = tokensB.length;

  // Compute LCS matrix
  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (tokensA[i - 1].toLowerCase() === tokensB[j - 1].toLowerCase()) {
        dp[i][j] = dp[i - 1][j - 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
  }

  // Backtrack to build diff tokens
  const diff: DiffToken[] = [];
  let i = m;
  let j = n;

  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && tokensA[i - 1].toLowerCase() === tokensB[j - 1].toLowerCase()) {
      diff.unshift({ type: 'common', value: tokensA[i - 1] });
      i--;
      j--;
    } else if (j > 0 && (i === 0 || dp[i][j - 1] >= dp[i - 1][j])) {
      diff.unshift({ type: 'added', value: tokensB[j - 1] });
      j--;
    } else if (i > 0 && (j === 0 || dp[i][j - 1] < dp[i - 1][j])) {
      diff.unshift({ type: 'removed', value: tokensA[i - 1] });
      i--;
    }
  }

  // Compact adjacent same-type tokens
  const compacted: DiffToken[] = [];
  for (const token of diff) {
    if (compacted.length > 0 && compacted[compacted.length - 1].type === token.type) {
      compacted[compacted.length - 1].value += token.value;
    } else {
      compacted.push({ ...token });
    }
  }

  return compacted;
}

export const VisualDiffViewer: React.FC<VisualDiffViewerProps> = ({
  originalText,
  simplifiedText,
  language = 'en',
}) => {
  const [viewMode, setViewMode] = useState<'inline' | 'split'>('inline');

  const diffTokens = useMemo(() => {
    return computeWordDiff(originalText, simplifiedText);
  }, [originalText, simplifiedText]);

  const removedCount = diffTokens.filter((t) => t.type === 'removed').length;
  const addedCount = diffTokens.filter((t) => t.type === 'added').length;

  return (
    <div className="bg-surface rounded-legal border border-border overflow-hidden shadow-subtle">
      {/* Diff Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between px-4 py-3 bg-surface-subtle border-b border-border gap-2">
        <div className="flex items-center gap-2">
          <GitCompare className="w-4 h-4 text-primary" />
          <span className="text-xs font-semibold text-text-primary uppercase tracking-wider">
            Syntactic & Lexical Delta
          </span>
          <span className="text-[11px] text-text-muted">
            ({language === 'hi' ? 'Devanagari Comparison' : 'English Comparison'})
          </span>
        </div>

        <div className="flex items-center gap-3">
          {/* Quick Metrics */}
          <div className="flex items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1 text-status-red text-[11px] font-mono px-1.5 py-0.5 rounded bg-status-red-subtle border border-status-red-border">
              -{removedCount} deleted
            </span>
            <span className="inline-flex items-center gap-1 text-primary text-[11px] font-mono px-1.5 py-0.5 rounded bg-primary-subtle border border-primary-border">
              +{addedCount} added
            </span>
          </div>

          {/* View Mode Toggle */}
          <div className="inline-flex items-center rounded-lg border border-border p-0.5 bg-surface">
            <button
              type="button"
              onClick={() => setViewMode('inline')}
              className={`flex items-center gap-1 px-2 py-1 rounded text-xs font-medium transition-colors ${
                viewMode === 'inline'
                  ? 'bg-primary text-white shadow-xs'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
              title="Inline Unified Diff"
            >
              <AlignLeft className="w-3 h-3" />
              <span>Unified</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('split')}
              className={`flex items-center gap-1 px-2 py-1 rounded text-xs font-medium transition-colors ${
                viewMode === 'split'
                  ? 'bg-primary text-white shadow-xs'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
              title="Side-by-side Split Diff"
            >
              <Columns className="w-3 h-3" />
              <span>Split</span>
            </button>
          </div>
        </div>
      </div>

      {/* Diff Content Body */}
      <div className="p-4 font-mono text-xs leading-relaxed">
        {viewMode === 'inline' ? (
          <div className="whitespace-pre-wrap select-text p-3 bg-surface rounded-lg border border-border min-h-[90px]">
            {diffTokens.map((token, index) => {
              if (token.type === 'removed') {
                return (
                  <span
                    key={index}
                    className="bg-status-red-subtle text-status-red border-b-2 border-status-red px-1 py-0.5 rounded-xs line-through mr-0.5"
                    title="Removed statutory expression"
                  >
                    {token.value}
                  </span>
                );
              }
              if (token.type === 'added') {
                return (
                  <span
                    key={index}
                    className="bg-primary-subtle text-primary border-b-2 border-primary font-medium px-1 py-0.5 rounded-xs mr-0.5"
                    title="Added simplified expression"
                  >
                    {token.value}
                  </span>
                );
              }
              return (
                <span key={index} className="text-text-primary">
                  {token.value}
                </span>
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Original Left Pane */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px] text-text-muted px-1">
                <span>Original Formulation</span>
                <span className="font-mono text-status-red">Removed / Altered</span>
              </div>
              <div className="whitespace-pre-wrap select-text p-3 bg-surface rounded-lg border border-border min-h-[90px]">
                {diffTokens.map((token, index) => {
                  if (token.type === 'removed') {
                    return (
                      <span
                        key={index}
                        className="bg-status-red-subtle text-status-red border-b border-status-red px-1 py-0.5 rounded-xs font-medium"
                      >
                        {token.value}
                      </span>
                    );
                  }
                  if (token.type === 'added') {
                    return null; // Don't show added tokens on original pane
                  }
                  return (
                    <span key={index} className="text-text-primary">
                      {token.value}
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Simplified Right Pane */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px] text-text-muted px-1">
                <span>Simplified Formulation</span>
                <span className="font-mono text-primary">Added / Substituted</span>
              </div>
              <div className="whitespace-pre-wrap select-text p-3 bg-surface rounded-lg border border-border min-h-[90px]">
                {diffTokens.map((token, index) => {
                  if (token.type === 'added') {
                    return (
                      <span
                        key={index}
                        className="bg-primary-subtle text-primary border-b border-primary px-1 py-0.5 rounded-xs font-medium"
                      >
                        {token.value}
                      </span>
                    );
                  }
                  if (token.type === 'removed') {
                    return null; // Don't show deleted tokens on simplified pane
                  }
                  return (
                    <span key={index} className="text-text-primary">
                      {token.value}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Legend Footer */}
      <div className="flex flex-wrap items-center justify-between px-4 py-2.5 bg-surface-subtle border-t border-border text-[11px] text-text-secondary">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-xs bg-status-red border border-status-red" />
            Statutory phrase omitted or weakened
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-xs bg-primary border border-primary" />
            Plain-language addition or substitution
          </span>
        </div>
        <div className="flex items-center gap-1 text-text-muted">
          <ShieldCheck className="w-3.5 h-3.5 text-primary" />
          <span>LCS Token-Level Alignment</span>
        </div>
      </div>
    </div>
  );
};
