import React, { useState, useEffect } from 'react';
import { PageShell } from '../components/layout/PageShell';
import { TextComparisonEditor } from '../components/analysis/TextComparisonEditor';
import { ContextEditor } from '../components/analysis/ContextEditor';
import { InputControls } from '../components/analysis/InputControls';
import { AnalysisResultsSection } from '../components/results/AnalysisResultsSection';
import type { LegalLanguage, LegalDomain, LegalPair, LMPPrediction } from '../types/analysis';
import { SAMPLE_LEGAL_PAIRS } from '../data/samplePairs';
import { Scale, CheckCircle2, Cpu } from 'lucide-react';
import { evaluatePairAPI, checkBackendHealth } from '../services/api';

export const AnalyzePage: React.FC = () => {
  const [language, setLanguage] = useState<LegalLanguage>('en');
  const [domain, setDomain] = useState<LegalDomain>('tenancy');
  const [originalText, setOriginalText] = useState<string>('');
  const [simplifiedText, setSimplifiedText] = useState<string>('');
  const [contextText, setContextText] = useState<string>('');

  const [validationErrors, setValidationErrors] = useState<{
    original?: string;
    simplified?: string;
  }>({});

  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [prediction, setPrediction] = useState<LMPPrediction | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [backendStatus, setBackendStatus] = useState<{ healthy: boolean; engine?: string }>({
    healthy: false,
  });

  useEffect(() => {
    checkBackendHealth().then(setBackendStatus);
  }, []);

  // Keyboard shortcut listener: Ctrl+Enter or Cmd+Enter to execute analysis
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        if (originalText.trim() && simplifiedText.trim() && !isAnalyzing) {
          handleAnalyze();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [originalText, simplifiedText, isAnalyzing, contextText, language, domain]);

  // Load a demonstration pair
  const handleSelectSample = (pair: LegalPair, autoRun = false) => {
    setOriginalText(pair.original);
    setSimplifiedText(pair.simplified);
    setContextText(pair.context || '');
    setLanguage(pair.language);
    setDomain(pair.domain);
    setValidationErrors({});
    setStatusMessage(`Loaded demonstration case: "${pair.title}". Ready for evaluation.`);
    setPrediction(null);

    if (autoRun) {
      setTimeout(() => {
        executeAnalysis(pair.original, pair.simplified, pair.context || '', pair.language, pair.domain);
      }, 50);
    }
  };

  const executeAnalysis = async (
    orig: string,
    simp: string,
    ctx: string,
    lang: LegalLanguage,
    dom: LegalDomain
  ) => {
    setIsAnalyzing(true);
    try {
      const result = await evaluatePairAPI({
        original: orig,
        simplified: simp,
        context: ctx,
        language: lang,
        domain: dom,
      });

      setPrediction(result);
      const errorCount = result.error_types.length;
      setStatusMessage(
        `Analysis complete: LMP Score ${result.lmp_score?.toFixed(1)}/10.0 (${result.decision}). ${
          errorCount === 0 ? 'No legal differences detected.' : `${errorCount} legal difference categor${errorCount > 1 ? 'ies' : 'y'} detected.`
        }`
      );
    } catch {
      setStatusMessage('Unable to complete analysis. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Trigger evaluation
  const handleAnalyze = async () => {
    const errors: { original?: string; simplified?: string } = {};

    if (!originalText.trim()) {
      errors.original = 'Please provide an original legal sentence to anchor the analysis.';
    }
    if (!simplifiedText.trim()) {
      errors.simplified = 'Please enter a simplified legal sentence candidate for verification.';
    }

    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      return;
    }

    setValidationErrors({});
    executeAnalysis(originalText, simplifiedText, contextText, language, domain);
  };

  const handleClearAll = () => {
    setOriginalText('');
    setSimplifiedText('');
    setContextText('');
    setValidationErrors({});
    setStatusMessage(null);
    setPrediction(null);
  };

  const hasInput = originalText.trim().length > 0 || simplifiedText.trim().length > 0;

  return (
    <PageShell className="space-y-6">
      {/* Page Introduction */}
      <section className="space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-border pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-editorial text-2xl font-bold tracking-tight text-text-primary">
                LegalLens
              </span>
              <span className="text-border-dark">•</span>
              <span className="font-editorial text-xl italic text-text-secondary">
                Legal meaning, carefully preserved.
              </span>
            </div>
            <p className="text-xs text-text-secondary mt-1 max-w-3xl leading-relaxed">
              Compare original and simplified legal text to investigate changes in obligations,
              conditions, exceptions, and other legally important elements.
            </p>
          </div>

          {/* Status Indicator */}
          <div className="self-start md:self-auto">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono border shadow-subtle ${
                backendStatus.healthy
                  ? 'bg-primary-subtle text-primary border-primary-border'
                  : 'bg-surface text-text-secondary border-border'
              }`}
            >
              {backendStatus.healthy ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                  <span>Model Engine: Connected (Port 5000)</span>
                </>
              ) : (
                <>
                  <Cpu className="w-3.5 h-3.5 text-text-secondary" />
                  <span>Model Engine: Local Heuristic Active</span>
                </>
              )}
            </span>
          </div>
        </div>
      </section>

      {/* Main Comparison Editors */}
      <section className="space-y-4">
        <TextComparisonEditor
          originalText={originalText}
          onOriginalTextChange={(text) => {
            setOriginalText(text);
            if (validationErrors.original) {
              setValidationErrors((prev) => ({ ...prev, original: undefined }));
            }
          }}
          simplifiedText={simplifiedText}
          onSimplifiedTextChange={(text) => {
            setSimplifiedText(text);
            if (validationErrors.simplified) {
              setValidationErrors((prev) => ({ ...prev, simplified: undefined }));
            }
          }}
          language={language}
          onQuickLoadSample={() => handleSelectSample(SAMPLE_LEGAL_PAIRS[0], true)}
          onClearOriginal={() => setOriginalText('')}
          onClearSimplified={() => setSimplifiedText('')}
          errorOriginal={validationErrors.original}
          errorSimplified={validationErrors.simplified}
        />

        {/* Expandable Context Editor */}
        <ContextEditor
          contextText={contextText}
          onContextTextChange={setContextText}
          language={language}
        />

        {/* Control Bar: Language, Domain, Sample Load, Analyze Trigger */}
        <InputControls
          language={language}
          onLanguageChange={setLanguage}
          domain={domain}
          onDomainChange={setDomain}
          onSelectSample={handleSelectSample}
          onClearAll={handleClearAll}
          onAnalyze={handleAnalyze}
          hasInput={hasInput}
          isAnalyzing={isAnalyzing}
        />
      </section>

      {/* Results Workspace: Rendered with computed predictions or ready state */}
      <section className="pt-2">
        <div className="flex items-center justify-between pb-3 border-b border-border mb-4">
          <div className="flex items-center gap-2">
            <Scale className="w-4 h-4 text-primary" />
            <h3 className="text-sm font-semibold text-text-primary">
              Legal Meaning Preservation Evaluation Workspace
            </h3>
          </div>
          <span className="text-[11px] font-mono text-text-muted">
            Target Model: IndoXLM-JUDGEBERT Multi-Task Regression
          </span>
        </div>

        <AnalysisResultsSection
          originalText={originalText}
          simplifiedText={simplifiedText}
          language={language}
          domain={domain}
          prediction={prediction}
          statusMessage={statusMessage}
          onDismissMessage={() => setStatusMessage(null)}
        />
      </section>
    </PageShell>
  );
};
