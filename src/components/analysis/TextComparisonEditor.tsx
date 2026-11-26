import React from 'react';
import { Trash2, Sparkles, AlertCircle } from 'lucide-react';
import { Button } from '../ui/Button';

interface TextComparisonEditorProps {
  originalText: string;
  onOriginalTextChange: (text: string) => void;
  simplifiedText: string;
  onSimplifiedTextChange: (text: string) => void;
  language: 'en' | 'hi';
  onQuickLoadSample?: () => void;
  onClearOriginal?: () => void;
  onClearSimplified?: () => void;
  errorOriginal?: string;
  errorSimplified?: string;
}

export const TextComparisonEditor: React.FC<TextComparisonEditorProps> = ({
  originalText,
  onOriginalTextChange,
  simplifiedText,
  onSimplifiedTextChange,
  language,
  onQuickLoadSample,
  onClearOriginal,
  onClearSimplified,
  errorOriginal,
  errorSimplified,
}) => {
  const getCounts = (text: string) => {
    const chars = text.length;
    const words = text.trim() === '' ? 0 : text.trim().split(/\s+/).length;
    return { chars, words };
  };

  const origCounts = getCounts(originalText);
  const simpCounts = getCounts(simplifiedText);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 w-full">
      {/* Original Legal Text Panel */}
      <div className="flex flex-col bg-surface rounded-legal border border-border shadow-subtle transition-all focus-within:border-primary/50 focus-within:ring-1 focus-within:ring-primary/20">
        {/* Panel Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-surface-subtle/40 rounded-t-legal">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-text-secondary" />
            <label htmlFor="original-legal-text" className="text-xs font-semibold uppercase tracking-wider text-text-primary">
              Original Legal Sentence
            </label>
            <span className="text-[11px] text-text-muted font-mono">(Ground Truth Anchor)</span>
          </div>
          <div className="flex items-center gap-2">
            {originalText && (
              <button
                type="button"
                onClick={onClearOriginal}
                className="text-text-muted hover:text-text-primary p-1 rounded transition-colors text-xs inline-flex items-center gap-1"
                title="Clear original text"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Clear</span>
              </button>
            )}
            {onQuickLoadSample && !originalText && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onQuickLoadSample}
                className="!text-xs !py-1 !px-2 text-primary"
                icon={<Sparkles className="w-3 h-3 text-primary" />}
              >
                Load Sample
              </Button>
            )}
          </div>
        </div>

        {/* Text Area */}
        <div className="p-4 flex-1 flex flex-col min-h-[180px]">
          <textarea
            id="original-legal-text"
            value={originalText}
            onChange={(e) => onOriginalTextChange(e.target.value)}
            placeholder={
              language === 'hi'
                ? 'मूल विधिक खंड या अनुबंध वाक्य दर्ज करें (उदा. "किरायेदार प्रत्येक माह की सातवीं तारीख तक किराया अदा करने हेतु बाध्य होगा...")...'
                : 'Enter original statutory or contractual legal clause (e.g. "The Tenant shall forthwith carry out all structural repairs within fourteen (14) days...")...'
            }
            rows={6}
            className={`w-full flex-1 resize-y bg-transparent text-sm leading-relaxed text-text-primary placeholder:text-text-muted/70 focus:outline-none ${
              language === 'hi' ? 'font-devanagari text-base' : 'font-sans'
            }`}
          />
        </div>

        {/* Panel Footer with Counters & Error */}
        <div className="flex items-center justify-between px-4 py-2.5 border-t border-border/80 bg-surface text-[11px] text-text-secondary rounded-b-legal">
          <div className="flex items-center gap-3">
            <span>
              <strong className="text-text-primary font-medium">{origCounts.words}</strong> words
            </span>
            <span>•</span>
            <span>
              <strong className="text-text-primary font-medium">{origCounts.chars}</strong> characters
            </span>
          </div>
          {errorOriginal && (
            <span className="text-status-red inline-flex items-center gap-1 font-medium">
              <AlertCircle className="w-3 h-3" />
              {errorOriginal}
            </span>
          )}
        </div>
      </div>

      {/* Simplified Legal Text Panel */}
      <div className="flex flex-col bg-surface rounded-legal border border-border shadow-subtle transition-all focus-within:border-primary/50 focus-within:ring-1 focus-within:ring-primary/20">
        {/* Panel Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-surface-subtle/40 rounded-t-legal">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary" />
            <label htmlFor="simplified-legal-text" className="text-xs font-semibold uppercase tracking-wider text-text-primary">
              Simplified Legal Sentence
            </label>
            <span className="text-[11px] text-text-muted font-mono">(Candidate for Preservation)</span>
          </div>
          <div className="flex items-center gap-2">
            {simplifiedText && (
              <button
                type="button"
                onClick={onClearSimplified}
                className="text-text-muted hover:text-text-primary p-1 rounded transition-colors text-xs inline-flex items-center gap-1"
                title="Clear simplified text"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Clear</span>
              </button>
            )}
            {onQuickLoadSample && !simplifiedText && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onQuickLoadSample}
                className="!text-xs !py-1 !px-2 text-primary"
                icon={<Sparkles className="w-3 h-3 text-primary" />}
              >
                Load Sample
              </Button>
            )}
          </div>
        </div>

        {/* Text Area */}
        <div className="p-4 flex-1 flex flex-col min-h-[180px]">
          <textarea
            id="simplified-legal-text"
            value={simplifiedText}
            onChange={(e) => onSimplifiedTextChange(e.target.value)}
            placeholder={
              language === 'hi'
                ? 'सरलीकृत वाक्य दर्ज करें जिसका विधिक अर्थ परीक्षण करना है (उदा. "किरायेदार हर महीने की 7 तारीख तक किराया दे सकता है...")...'
                : 'Enter simplified plain-language version to test for legal drift, weakened duties, or omissions...'
            }
            rows={6}
            className={`w-full flex-1 resize-y bg-transparent text-sm leading-relaxed text-text-primary placeholder:text-text-muted/70 focus:outline-none ${
              language === 'hi' ? 'font-devanagari text-base' : 'font-sans'
            }`}
          />
        </div>

        {/* Panel Footer with Counters & Error */}
        <div className="flex items-center justify-between px-4 py-2.5 border-t border-border/80 bg-surface text-[11px] text-text-secondary rounded-b-legal">
          <div className="flex items-center gap-3">
            <span>
              <strong className="text-text-primary font-medium">{simpCounts.words}</strong> words
            </span>
            <span>•</span>
            <span>
              <strong className="text-text-primary font-medium">{simpCounts.chars}</strong> characters
            </span>
          </div>
          {errorSimplified && (
            <span className="text-status-red inline-flex items-center gap-1 font-medium">
              <AlertCircle className="w-3 h-3" />
              {errorSimplified}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
