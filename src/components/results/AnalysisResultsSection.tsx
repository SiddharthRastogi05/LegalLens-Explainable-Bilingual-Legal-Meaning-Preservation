import React, { useState } from 'react';
import type { LMPPrediction, LegalLanguage, LegalDomain } from '../../types/analysis';
import { LMPScoreCard } from './LMPScoreCard';
import { ErrorCategoryList } from './ErrorCategoryList';
import { HighlightedTextViewer } from './HighlightedTextViewer';
import { ExplanationPanel } from './ExplanationPanel';
import { BaselineComparisonTable } from './BaselineComparisonTable';
import { VisualDiffViewer } from './VisualDiffViewer';
import { AlertBanner } from '../ui/AlertBanner';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { FileText, ShieldAlert, CheckCircle2, AlertTriangle } from 'lucide-react';
import { downloadAuditReport } from '../../services/api';

interface AnalysisResultsSectionProps {
  originalText: string;
  simplifiedText: string;
  language: LegalLanguage;
  domain?: LegalDomain;
  prediction: LMPPrediction | null;
  statusMessage?: string | null;
  onDismissMessage?: () => void;
}

export const AnalysisResultsSection: React.FC<AnalysisResultsSectionProps> = ({
  originalText,
  simplifiedText,
  language,
  domain = 'tenancy',
  prediction,
  statusMessage,
  onDismissMessage,
}) => {
  const isUnavailable = !prediction || prediction.inference_status === 'unavailable' || prediction.inference_status === 'ready_for_model';
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async () => {
    if (!prediction) return;
    setIsExporting(true);
    try {
      await downloadAuditReport({
        original: originalText,
        simplified: simplifiedText,
        prediction,
        language,
        domain,
      });
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="space-y-6 pt-2">
      {/* Ready / Status Message */}
      {statusMessage && (
        <AlertBanner
          type="info"
          title="Analysis Status"
          message={statusMessage}
          onDismiss={onDismissMessage}
          className="border-primary-border bg-primary-subtle"
        />
      )}

      {/* Action Header when Prediction is Computed */}
      {prediction && prediction.inference_status === 'computed' && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 bg-surface rounded-legal border border-border shadow-subtle">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-text-primary">Legal Risk Level:</span>
            {prediction.risk_level === 'CRITICAL LEGAL DIVERGENCE' ? (
              <Badge variant="error" size="sm" icon={<ShieldAlert className="w-3 h-3" />}>
                CRITICAL LEGAL DIVERGENCE
              </Badge>
            ) : prediction.risk_level === 'MODERATE RISK' ? (
              <Badge variant="warning" size="sm" icon={<AlertTriangle className="w-3 h-3" />}>
                MODERATE RISK
              </Badge>
            ) : (
              <Badge variant="subtle" size="sm" icon={<CheckCircle2 className="w-3 h-3" />}>
                LOW / PRESERVED
              </Badge>
            )}
            <span className="text-[11px] font-mono text-text-muted hidden md:inline">
              (IndoXLM-JUDGEBERT v1.0)
            </span>
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleExport}
            isLoading={isExporting}
            icon={<FileText className="w-3.5 h-3.5 text-primary" />}
          >
            Export Legal Audit Memo
          </Button>
        </div>
      )}

      {/* Top Cards: LMP Score & Error Categories */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-1">
          <LMPScoreCard
            score={prediction?.lmp_score ?? null}
            decision={prediction?.decision ?? null}
            uncertainty={prediction?.uncertainty ?? null}
            isUnavailable={isUnavailable}
          />
        </div>

        <div className="lg:col-span-2">
          <ErrorCategoryList
            detectedCategories={prediction?.error_types ?? []}
            isUnavailable={isUnavailable}
          />
        </div>
      </div>

      {/* Spans / Highlights Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <HighlightedTextViewer
          label="Original Sentence Span Inspection"
          sublabel="Statutory duty & condition anchors"
          text={originalText}
          spans={prediction?.highlights.original ?? []}
          isOriginal={true}
          language={language}
        />
        <HighlightedTextViewer
          label="Simplified Sentence Span Inspection"
          sublabel="Identified drift, shifts, & omissions"
          text={simplifiedText}
          spans={prediction?.highlights.simplified ?? []}
          isOriginal={false}
          language={language}
        />
      </div>

      {/* Visual Syntactic & Lexical Diff Delta */}
      {prediction && (
        <VisualDiffViewer
          originalText={originalText}
          simplifiedText={simplifiedText}
          language={language}
        />
      )}

      {/* Rationale & Baseline Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <ExplanationPanel
          explanation={prediction?.explanation ?? null}
          isUnavailable={isUnavailable}
        />
        <BaselineComparisonTable
          baseline={prediction?.baseline_similarity ?? null}
          isUnavailable={isUnavailable}
        />
      </div>
    </div>
  );
};
