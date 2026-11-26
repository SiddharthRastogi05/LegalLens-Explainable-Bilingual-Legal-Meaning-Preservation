import React, { useState } from 'react';
import { PageShell } from '../components/layout/PageShell';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { AlertBanner } from '../components/ui/AlertBanner';
import type { LegalDomain, LMPPrediction } from '../types/analysis';
import { Globe, ArrowRightLeft, Trash2, BookOpen, Sparkles, Scale } from 'lucide-react';
import { HighlightedTextViewer } from '../components/results/HighlightedTextViewer';
import { LMPScoreCard } from '../components/results/LMPScoreCard';
import { ErrorCategoryList } from '../components/results/ErrorCategoryList';
import { ExplanationPanel } from '../components/results/ExplanationPanel';
import { evaluateBilingualAPI, downloadAuditReport } from '../services/api';
import { FileText } from 'lucide-react';

interface BilingualSample {
  id: string;
  title: string;
  domain: LegalDomain;
  english: string;
  hindi: string;
  context?: string;
  discrepancyNote: string;
}

const BILINGUAL_SAMPLES: BilingualSample[] = [
  {
    id: 'bil-1',
    title: 'Model Tenancy Act — Rent Due Date (Equivalent)',
    domain: 'tenancy',
    english: 'The tenant shall pay the rent by the date specified in the tenancy agreement, failing which interest shall accrue.',
    hindi: 'किरायेदार किरायेदारी समझौते में निर्दिष्ट तारीख तक किराया अदा करेगा, ऐसा न करने पर ब्याज देय होगा।',
    context: 'Section 8 (Rent and Payment Obligations), Model Tenancy Act 2021.',
    discrepancyNote: 'Mutual legal equivalence: Both texts mandate payment by stipulated date with default interest liabilities.',
  },
  {
    id: 'bil-2',
    title: 'Notice Period Discrepancy (30 Days vs 15 Din)',
    domain: 'tenancy',
    english: 'Either party may terminate the tenancy agreement by serving thirty (30) days prior written notice upon the other.',
    hindi: 'कोई भी पक्ष दूसरे पक्ष को 15 दिन की पूर्व लिखित सूचना देकर किरायेदारी समझौते को समाप्त कर सकता है।',
    context: 'Section 16 (Notice for Termination of Tenancy).',
    discrepancyNote: 'Critical substantive divergence: The Hindi clause specifies 15 days, prejudicing the 30-day statutory notice period.',
  },
  {
    id: 'bil-3',
    title: 'Obligation vs. Discretion in Utility Payments',
    domain: 'tenancy',
    english: 'The tenant shall punctually pay all charges for electricity and water consumed on the premises directly to the service provider.',
    hindi: 'किरायेदार परिसर में उपयोग की गई बिजली और पानी के शुल्क का भुगतान कर सकता है।',
    context: 'Agreement Clause 5.2 (Utility Charges).',
    discrepancyNote: 'Obligation shift: English mandates ("shall punctually pay") while Hindi uses discretionary ("कर सकता है").',
  },
];

export const BilingualReviewPage: React.FC = () => {
  const [domain, setDomain] = useState<LegalDomain>('tenancy');
  const [englishText, setEnglishText] = useState<string>('');
  const [hindiText, setHindiText] = useState<string>('');
  const [contextText, setContextText] = useState<string>('');
  const [contextOpen, setContextOpen] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [isComparing, setIsComparing] = useState(false);
  const [selectedSample, setSelectedSample] = useState<BilingualSample | null>(null);
  const [prediction, setPrediction] = useState<LMPPrediction | null>(null);

  const handleLoadSample = (sample: BilingualSample, autoRun = false) => {
    setEnglishText(sample.english);
    setHindiText(sample.hindi);
    setDomain(sample.domain);
    setContextText(sample.context || '');
    setSelectedSample(sample);
    setValidationError(null);
    setPrediction(null);

    if (autoRun) {
      setTimeout(() => {
        executeBilingualComparison(sample.english, sample.hindi, sample.context || '', sample.domain);
      }, 50);
    }
  };

  const executeBilingualComparison = async (
    en: string,
    hi: string,
    ctx: string,
    dom: LegalDomain
  ) => {
    setIsComparing(true);
    try {
      const pred = await evaluateBilingualAPI({
        english: en,
        hindi: hi,
        context: ctx,
        domain: dom,
      });
      setPrediction(pred);
    } catch {
      setValidationError('Failed to complete bilingual comparison.');
    } finally {
      setIsComparing(false);
    }
  };

  const handleClear = () => {
    setEnglishText('');
    setHindiText('');
    setContextText('');
    setSelectedSample(null);
    setValidationError(null);
    setPrediction(null);
  };

  const handleCompare = async () => {
    if (!englishText.trim() || !hindiText.trim()) {
      setValidationError('Both English and Hindi text clauses must be provided for bilingual comparison.');
      return;
    }
    setValidationError(null);
    executeBilingualComparison(englishText, hindiText, contextText, domain);
  };

  return (
    <PageShell className="space-y-6">
      {/* Page Title & Scope */}
      <section className="space-y-2 border-b border-border pb-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary-subtle text-primary flex items-center justify-center">
                <Globe className="w-4 h-4" />
              </div>
              <h1 className="font-editorial text-2xl font-bold tracking-tight text-text-primary">
                Bilingual Legal Review (English ↔ हिन्दी)
              </h1>
            </div>
            <p className="text-xs text-text-secondary mt-1.5 max-w-3xl leading-relaxed">
              Verify cross-lingual legal meaning preservation between English statutes/contracts and
              Hindi plain-language translations under Indian tenancy and employment law.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start md:self-auto">
            <Badge variant="subtle" size="sm" icon={<Sparkles className="w-3 h-3 text-primary" />}>
              Cross-Lingual IndoXLM Anchor
            </Badge>
          </div>
        </div>
      </section>

      {/* Domain and Sample Selector Bar */}
      <section className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-3.5 bg-surface rounded-legal border border-border shadow-subtle">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1.5">
            <label htmlFor="bilingual-domain" className="text-xs text-text-secondary font-medium">Domain:</label>
            <select
              id="bilingual-domain"
              value={domain}
              onChange={(e) => setDomain(e.target.value as LegalDomain)}
              className="text-xs bg-surface-subtle border border-border rounded-lg px-2.5 py-1.5 text-text-primary focus:outline-none"
            >
              <option value="tenancy">Tenancy (Rent Control & MTA)</option>
              <option value="employment">Employment & Service Contracts</option>
            </select>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-xs text-text-secondary font-medium">MTA Benchmark Clauses:</span>
            <div className="flex items-center gap-1">
              {BILINGUAL_SAMPLES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => handleLoadSample(s, true)}
                  className={`text-xs px-2.5 py-1 rounded-md border transition-colors ${
                    selectedSample?.id === s.id
                      ? 'bg-primary text-white border-primary shadow-subtle font-medium'
                      : 'bg-surface-subtle text-text-secondary hover:text-text-primary border-border'
                  }`}
                >
                  Pair {idx + 1}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2">
          {(englishText || hindiText) && (
            <Button variant="ghost" size="sm" onClick={handleClear} icon={<Trash2 className="w-3.5 h-3.5" />}>
              Clear
            </Button>
          )}
          <Button
            variant="primary"
            size="md"
            onClick={handleCompare}
            disabled={!englishText.trim() || !hindiText.trim()}
            isLoading={isComparing}
            icon={<ArrowRightLeft className="w-3.5 h-3.5" />}
          >
            Compare Cross-Lingual Meaning
          </Button>
        </div>
      </section>

      {/* Validation Banner */}
      {validationError && (
        <AlertBanner
          type="error"
          title="Validation Error"
          message={validationError}
          onDismiss={() => setValidationError(null)}
        />
      )}

      {/* Dual Text Panels (English vs Hindi) */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* English Panel */}
        <div className="bg-surface rounded-legal border border-border shadow-subtle flex flex-col">
          <div className="px-4 py-3 border-b border-border bg-surface-subtle/40 rounded-t-legal flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-text-secondary" />
              <label htmlFor="bilingual-english-input" className="text-xs font-semibold uppercase tracking-wider text-text-primary">
                English Legal Sentence (Source / Statute)
              </label>
            </div>
            <Badge variant="outline" size="sm">English (EN)</Badge>
          </div>
          <div className="p-4 flex-1 flex flex-col min-h-[160px]">
            <textarea
              id="bilingual-english-input"
              value={englishText}
              onChange={(e) => setEnglishText(e.target.value)}
              placeholder="Enter English legal clause (e.g. 'The tenant shall not assign or sublet the demised premises without prior written landlord consent.')..."
              rows={5}
              className="w-full flex-1 resize-y bg-transparent text-sm leading-relaxed text-text-primary focus:outline-none"
            />
          </div>
          <div className="px-4 py-2 border-t border-border/80 text-[11px] text-text-muted flex justify-between bg-surface rounded-b-legal">
            <span>{englishText.trim() ? englishText.trim().split(/\s+/).length : 0} words</span>
            <span>{englishText.length} characters</span>
          </div>
        </div>

        {/* Hindi Panel */}
        <div className="bg-surface rounded-legal border border-border shadow-subtle flex flex-col">
          <div className="px-4 py-3 border-b border-border bg-surface-subtle/40 rounded-t-legal flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary" />
              <label htmlFor="bilingual-hindi-input" className="text-xs font-semibold uppercase tracking-wider text-text-primary">
                हिन्दी विधिक वाक्य (अनुवाद / सरलीकरण)
              </label>
            </div>
            <Badge variant="subtle" size="sm">हिन्दी (HI)</Badge>
          </div>
          <div className="p-4 flex-1 flex flex-col min-h-[160px]">
            <textarea
              id="bilingual-hindi-input"
              value={hindiText}
              onChange={(e) => setHindiText(e.target.value)}
              placeholder="हिंदी अनुवाद अथवा सरलीकृत विधिक वाक्य दर्ज करें (उदा. 'किरायेदार भूस्वामी की पूर्व लिखित सहमति के बिना परिसर को उप-किराये पर नहीं देगा।')..."
              rows={5}
              className="w-full flex-1 resize-y bg-transparent text-base leading-relaxed text-text-primary focus:outline-none font-devanagari"
            />
          </div>
          <div className="px-4 py-2 border-t border-border/80 text-[11px] text-text-muted flex justify-between bg-surface rounded-b-legal">
            <span>{hindiText.trim() ? hindiText.trim().split(/\s+/).length : 0} शब्द</span>
            <span>{hindiText.length} वर्ण</span>
          </div>
        </div>
      </section>

      {/* Optional Context Accordion */}
      <div className="bg-surface border border-border rounded-legal shadow-subtle overflow-hidden">
        <button
          type="button"
          onClick={() => setContextOpen(!contextOpen)}
          className="w-full flex items-center justify-between px-4 py-3 hover:bg-surface-subtle/50 text-left"
        >
          <div className="flex items-center gap-2 text-xs font-semibold text-text-primary">
            <BookOpen className="w-3.5 h-3.5 text-primary" />
            <span>Optional Statutory Provision / Clause Context</span>
          </div>
          <span className="text-xs text-text-muted">{contextOpen ? 'Hide' : 'Expand'}</span>
        </button>
        {contextOpen && (
          <div className="p-4 border-t border-border bg-surface-subtle/30">
            <textarea
              value={contextText}
              onChange={(e) => setContextText(e.target.value)}
              placeholder="Provide statutory reference or neighbouring agreement context..."
              rows={2}
              className="w-full bg-surface border border-border rounded-lg p-2.5 text-xs text-text-primary focus:outline-none"
            />
          </div>
        )}
      </div>

      {/* Statutory Analytical Annotation (If loaded) */}
      {selectedSample && (
        <div className="p-3 bg-surface-subtle/70 border border-border rounded-lg text-xs space-y-1">
          <div className="flex items-center gap-1.5 font-semibold text-text-primary">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <span>Statutory Analytical Annotation:</span>
          </div>
          <p className="text-text-secondary leading-relaxed">{selectedSample.discrepancyNote}</p>
        </div>
      )}

      {/* Results Section */}
      <section className="space-y-4 pt-2">
        <div className="flex items-center justify-between border-b border-border pb-2">
          <div className="flex items-center gap-2">
            <Scale className="w-4 h-4 text-primary" />
            <h3 className="text-sm font-semibold text-text-primary">
              Cross-Lingual Equivalence & Legal Drift Evaluation
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-text-secondary">
              {prediction ? `Decision: ${prediction.decision}` : 'Awaiting Comparison'}
            </span>
            {prediction && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => downloadAuditReport({
                  original: englishText,
                  simplified: hindiText,
                  prediction,
                  language: 'hi',
                  domain,
                })}
                icon={<FileText className="w-3.5 h-3.5 text-primary" />}
              >
                Export Audit Memo
              </Button>
            )}
          </div>
        </div>

        {prediction ? (
          <div className="space-y-5">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              <div className="lg:col-span-1">
                <LMPScoreCard
                  score={prediction.lmp_score}
                  decision={prediction.decision}
                  uncertainty={prediction.uncertainty}
                  isUnavailable={false}
                />
              </div>
              <div className="lg:col-span-2">
                <ErrorCategoryList
                  detectedCategories={prediction.error_types}
                  isUnavailable={false}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <HighlightedTextViewer
                label="English Source Spans"
                sublabel="Legal modality anchors"
                text={englishText}
                spans={prediction.highlights.original}
                isOriginal={true}
                language="en"
              />
              <HighlightedTextViewer
                label="Hindi Candidate Spans"
                sublabel="विधिक दायित्व एवं विसंगति"
                text={hindiText}
                spans={prediction.highlights.simplified}
                isOriginal={false}
                language="hi"
              />
            </div>

            <ExplanationPanel
              explanation={prediction.explanation}
              isUnavailable={false}
            />
          </div>
        ) : (
          <div className="p-8 border border-dashed border-border rounded-legal text-center bg-surface/40 text-xs text-text-secondary">
            Select a sample pair or enter English and Hindi legal texts above, then click{' '}
            <strong className="text-text-primary">Compare Cross-Lingual Meaning</strong> to inspect alignment.
          </div>
        )}
      </section>
    </PageShell>
  );
};
