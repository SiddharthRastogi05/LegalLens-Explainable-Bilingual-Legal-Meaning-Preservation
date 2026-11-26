import React, { useState } from 'react';
import { ChevronDown, ChevronRight, BookOpen, X } from 'lucide-react';

interface ContextEditorProps {
  contextText: string;
  onContextTextChange: (text: string) => void;
  language: 'en' | 'hi';
}

export const ContextEditor: React.FC<ContextEditorProps> = ({
  contextText,
  onContextTextChange,
  language,
}) => {
  const [isOpen, setIsOpen] = useState(Boolean(contextText));

  return (
    <div className="w-full bg-surface border border-border rounded-legal shadow-subtle overflow-hidden transition-all">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-4 py-3 bg-surface hover:bg-surface-subtle/50 transition-colors text-left"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-2.5">
          <BookOpen className="w-4 h-4 text-primary" />
          <div>
            <span className="text-xs font-semibold text-text-primary">
              Optional Neighbouring Clause / Context
            </span>
            <span className="text-xs text-text-secondary ml-2 font-normal hidden sm:inline">
              (Improves JUDGEBERT disambiguation for cross-clause references)
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {contextText && (
            <span className="text-[10px] bg-primary-subtle text-primary px-2 py-0.5 rounded-full font-medium">
              Context Provided
            </span>
          )}
          {isOpen ? (
            <ChevronDown className="w-4 h-4 text-text-secondary" />
          ) : (
            <ChevronRight className="w-4 h-4 text-text-secondary" />
          )}
        </div>
      </button>

      {isOpen && (
        <div className="p-4 border-t border-border bg-surface-subtle/30 space-y-2">
          <div className="flex items-center justify-between text-xs text-text-secondary">
            <span>Preceding or succeeding paragraph, statutory section, or agreement header:</span>
            {contextText && (
              <button
                type="button"
                onClick={() => onContextTextChange('')}
                className="text-text-muted hover:text-text-primary inline-flex items-center gap-1 text-[11px]"
              >
                <X className="w-3 h-3" /> Clear Context
              </button>
            )}
          </div>
          <textarea
            value={contextText}
            onChange={(e) => onContextTextChange(e.target.value)}
            placeholder={
              language === 'hi'
                ? 'उदा. धारा 4.1: किराया भुगतान के सामान्य नियम एवं मकान मालिक की पूर्व सूचना शर्तें...'
                : 'e.g. Clause 14.1: General terms of possession and landlord remedies under Model Tenancy Act 2021...'
            }
            rows={3}
            className={`w-full bg-surface border border-border rounded-lg p-3 text-xs leading-relaxed text-text-primary focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 ${
              language === 'hi' ? 'font-devanagari text-sm' : 'font-sans'
            }`}
          />
        </div>
      )}
    </div>
  );
};
