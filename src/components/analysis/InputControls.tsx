import React from 'react';
import type { LegalLanguage, LegalDomain, LegalPair } from '../../types/analysis';
import { Button } from '../ui/Button';
import { SampleSelector } from './SampleSelector';
import { Play, RotateCcw, Building2, Briefcase, Globe2 } from 'lucide-react';

interface InputControlsProps {
  language: LegalLanguage;
  onLanguageChange: (lang: LegalLanguage) => void;
  domain: LegalDomain;
  onDomainChange: (dom: LegalDomain) => void;
  onSelectSample: (pair: LegalPair) => void;
  onClearAll: () => void;
  onAnalyze: () => void;
  hasInput: boolean;
  isAnalyzing?: boolean;
}

export const InputControls: React.FC<InputControlsProps> = ({
  language,
  onLanguageChange,
  domain,
  onDomainChange,
  onSelectSample,
  onClearAll,
  onAnalyze,
  hasInput,
  isAnalyzing = false,
}) => {
  return (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 p-4 bg-surface rounded-legal border border-border shadow-subtle">
      {/* Left Selectors */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Language selector */}
        <div className="flex items-center gap-1.5">
          <label htmlFor="language-select" className="text-xs text-text-secondary font-medium flex items-center gap-1">
            <Globe2 className="w-3.5 h-3.5" /> Language:
          </label>
          <select
            id="language-select"
            value={language}
            onChange={(e) => onLanguageChange(e.target.value as LegalLanguage)}
            className="text-xs font-medium bg-surface-subtle border border-border rounded-lg px-2.5 py-1.5 text-text-primary focus:outline-none focus:border-primary/50 cursor-pointer"
          >
            <option value="en">English (Common Law Syntax)</option>
            <option value="hi">हिन्दी (भारतीय विधिक मानक)</option>
          </select>
        </div>

        {/* Domain selector */}
        <div className="flex items-center gap-1.5">
          <label htmlFor="domain-select" className="text-xs text-text-secondary font-medium flex items-center gap-1">
            {domain === 'tenancy' ? (
              <Building2 className="w-3.5 h-3.5 text-primary" />
            ) : (
              <Briefcase className="w-3.5 h-3.5 text-primary" />
            )}
            Domain:
          </label>
          <select
            id="domain-select"
            value={domain}
            onChange={(e) => onDomainChange(e.target.value as LegalDomain)}
            className="text-xs font-medium bg-surface-subtle border border-border rounded-lg px-2.5 py-1.5 text-text-primary focus:outline-none focus:border-primary/50 cursor-pointer"
          >
            <option value="tenancy">Tenancy & Rent Control (Model Tenancy Act)</option>
            <option value="employment">Employment & Service Agreements</option>
          </select>
        </div>

        {/* Sample selector */}
        <div className="hidden md:block">
          <SampleSelector onSelectSample={onSelectSample} currentLanguage={language} />
        </div>
      </div>

      {/* Right Action Buttons */}
      <div className="flex items-center justify-end gap-2.5">
        <div className="md:hidden">
          <SampleSelector onSelectSample={onSelectSample} currentLanguage={language} />
        </div>

        {hasInput && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onClearAll}
            icon={<RotateCcw className="w-3.5 h-3.5" />}
          >
            Clear All
          </Button>
        )}

        <Button
          type="button"
          variant="primary"
          size="md"
          onClick={onAnalyze}
          disabled={!hasInput}
          isLoading={isAnalyzing}
          icon={<Play className="w-4 h-4 fill-white" />}
          className="px-6 font-semibold shadow-elevated"
        >
          <span>Evaluate Meaning Preservation</span>
          <kbd className="hidden sm:inline-block ml-2 px-1.5 py-0.5 text-[10px] font-mono bg-white/20 rounded text-white/90 border border-white/25">
            Ctrl+↵
          </kbd>
        </Button>
      </div>
    </div>
  );
};
