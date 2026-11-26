import React, { useState } from 'react';
import { PageShell } from '../components/layout/PageShell';
import { CsvUploader } from '../components/batch/CsvUploader';
import { BatchTable } from '../components/batch/BatchTable';
import type { BatchRow } from '../types/analysis';
import { OFFICIAL_BENCHMARK_BATCH_ROWS } from '../data/sampleBatch';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { AlertBanner } from '../components/ui/AlertBanner';
import { FileSpreadsheet, Sparkles, AlertTriangle, Play, CheckCircle2 } from 'lucide-react';
import { Modal } from '../components/ui/Modal';
import { HighlightedTextViewer } from '../components/results/HighlightedTextViewer';
import { LMPScoreCard } from '../components/results/LMPScoreCard';
import { ErrorCategoryList } from '../components/results/ErrorCategoryList';
import { evaluateBatchAPI } from '../services/api';

export const BatchAnalysisPage: React.FC = () => {
  // Starts with clean, professional empty state
  const [rows, setRows] = useState<BatchRow[]>([]);
  const [fileName, setFileName] = useState<string>('');
  const [isOfficialBenchmark, setIsOfficialBenchmark] = useState<boolean>(false);
  const [selectedRow, setSelectedRow] = useState<BatchRow | null>(null);
  const [detailModalOpen, setDetailModalOpen] = useState<boolean>(false);
  const [isAnalyzingBatch, setIsAnalyzingBatch] = useState<boolean>(false);

  const handleDataParsed = (parsedRows: BatchRow[], uploadedFileName: string) => {
    setRows(parsedRows);
    setFileName(uploadedFileName);
    setIsOfficialBenchmark(false);
  };

  const handleClear = () => {
    setRows([]);
    setFileName('');
    setIsOfficialBenchmark(false);
    setSelectedRow(null);
  };

  const handleLoadOfficialBenchmark = () => {
    setRows(OFFICIAL_BENCHMARK_BATCH_ROWS);
    setFileName('MTA_2021_Official_Benchmark_Corpus.csv');
    setIsOfficialBenchmark(true);
    // Automatically trigger verification on load for seamless UX
    setTimeout(() => {
      runBatchEvaluation(OFFICIAL_BENCHMARK_BATCH_ROWS);
    }, 50);
  };

  const handleRowClick = (row: BatchRow) => {
    setSelectedRow(row);
    setDetailModalOpen(true);
  };

  const runBatchEvaluation = async (targetRows: BatchRow[]) => {
    if (targetRows.length === 0) return;
    setIsAnalyzingBatch(true);

    try {
      const results = await evaluateBatchAPI(targetRows);
      const resultMap = new Map(results.map((r) => [r.id, r]));

      setRows((prev) =>
        prev.map((row) => {
          const res = resultMap.get(row.id);
          if (res && res.prediction) {
            return {
              ...row,
              status: 'Validated',
              prediction: res.prediction,
            };
          }
          return row;
        })
      );
    } finally {
      setIsAnalyzingBatch(false);
    }
  };

  const handleRunBatchInference = async () => {
    runBatchEvaluation(rows);
  };

  const evaluatedCount = rows.filter((r) => r.prediction !== null && r.prediction !== undefined).length;

  return (
    <PageShell className="space-y-6">
      {/* Page Header */}
      <section className="space-y-2 border-b border-border pb-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary-subtle text-primary flex items-center justify-center">
                <FileSpreadsheet className="w-4 h-4" />
              </div>
              <h1 className="font-editorial text-2xl font-bold tracking-tight text-text-primary">
                Batch Legal Text Verification
              </h1>
            </div>
            <p className="text-xs text-text-secondary mt-1.5 max-w-3xl leading-relaxed">
              Upload multi-row CSV datasets of statutory and contractual clauses for client-side
              syntax validation, automated meaning preservation evaluation, and audit reporting.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start md:self-auto">
            <Badge variant="subtle" size="sm" icon={<Sparkles className="w-3 h-3 text-primary" />}>
              Client-Side Parsed · 100% Local Privacy
            </Badge>
          </div>
        </div>
      </section>

      {/* Model Notice */}
      <AlertBanner
        type="info"
        title="Batch Inference Pipeline"
        message={
          evaluatedCount > 0
            ? `Batch analysis complete: ${evaluatedCount} of ${rows.length} rows evaluated. Real scores, risk assessments, and difference categories populated.`
            : "Client-side CSV parsing is ready. Upload your CSV or load the official MTA 2021 benchmark below to run meaning preservation verification."
        }
      />

      {/* CSV Uploader */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-text-primary">
            Upload CSV File
          </h3>
          {rows.length === 0 && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleLoadOfficialBenchmark}
              icon={<Sparkles className="w-3.5 h-3.5 text-primary" />}
            >
              Load MTA 2021 Reference Benchmark (6 Pairs)
            </Button>
          )}
        </div>

        <CsvUploader
          onDataParsed={handleDataParsed}
          onClear={handleClear}
          fileName={fileName}
          rowCount={rows.length}
        />
      </section>

      {/* Results Table Section */}
      <section className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-text-primary">
              Batch Dataset Records {rows.length > 0 ? `(${rows.length})` : ''}
            </h3>
            <p className="text-[11px] text-text-secondary mt-0.5">
              Click any row to inspect individual clause alignment, highlighted spans, and statutory citations
            </p>
          </div>

          <div className="flex items-center gap-2">
            {isOfficialBenchmark && (
              <Badge variant="subtle" size="sm" icon={<CheckCircle2 className="w-3 h-3" />}>
                MTA 2021 Official Benchmark Loaded
              </Badge>
            )}

            {rows.length > 0 && (
              <Button
                type="button"
                variant="primary"
                size="sm"
                onClick={handleRunBatchInference}
                isLoading={isAnalyzingBatch}
                icon={<Play className="w-3.5 h-3.5 fill-white" />}
              >
                Run Batch Meaning Verification ({rows.length} Pairs)
              </Button>
            )}
          </div>
        </div>

        {rows.length > 0 ? (
          <BatchTable
            rows={rows}
            onSelectRow={handleRowClick}
            selectedRowId={selectedRow?.id}
          />
        ) : (
          <div className="p-12 border border-dashed border-border rounded-legal text-center bg-surface/50 space-y-3">
            <FileSpreadsheet className="w-8 h-8 text-text-muted mx-auto" />
            <div className="text-sm font-semibold text-text-primary">No batch data loaded</div>
            <p className="text-xs text-text-secondary max-w-sm mx-auto">
              Drag and drop a CSV file with "original" and "simplified" headers, or load the official Model Tenancy Act benchmark.
            </p>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={handleLoadOfficialBenchmark}
              icon={<Sparkles className="w-3.5 h-3.5" />}
            >
              Load MTA 2021 Reference Benchmark
            </Button>
          </div>
        )}
      </section>

      {/* Row Detail Inspection Modal */}
      {selectedRow && (
        <Modal
          isOpen={detailModalOpen}
          onClose={() => setDetailModalOpen(false)}
          title={`Batch Record: ${selectedRow.id}`}
          description={`Domain: ${selectedRow.domain} · Language: ${selectedRow.language.toUpperCase()} · Status: ${selectedRow.status}`}
          maxWidth="lg"
        >
          <div className="space-y-4">
            {selectedRow.validationError && (
              <div className="p-3 bg-status-red-subtle border border-status-red-border rounded-lg text-xs text-status-red flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>Validation Failure: {selectedRow.validationError}</span>
              </div>
            )}

            {selectedRow.prediction && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="md:col-span-1">
                  <LMPScoreCard
                    score={selectedRow.prediction.lmp_score}
                    decision={selectedRow.prediction.decision}
                    uncertainty={selectedRow.prediction.uncertainty}
                    isUnavailable={false}
                  />
                </div>
                <div className="md:col-span-2">
                  <ErrorCategoryList
                    detectedCategories={selectedRow.prediction.error_types}
                    isUnavailable={false}
                  />
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <HighlightedTextViewer
                label="Original Sentence"
                text={selectedRow.original}
                spans={selectedRow.prediction?.highlights.original || []}
                isOriginal={true}
                language={selectedRow.language}
              />
              <HighlightedTextViewer
                label="Simplified Candidate"
                text={selectedRow.simplified}
                spans={selectedRow.prediction?.highlights.simplified || []}
                isOriginal={false}
                language={selectedRow.language}
              />
            </div>

            {selectedRow.context && (
              <div className="p-3 bg-surface-subtle/60 rounded-lg border border-border text-xs">
                <strong className="text-text-primary block mb-1">Statutory Clause Context:</strong>
                <p className="text-text-secondary">{selectedRow.context}</p>
              </div>
            )}

            {selectedRow.prediction?.explanation && (
              <div className="p-3 bg-primary-subtle/50 rounded-lg border border-primary-border text-xs">
                <strong className="text-primary block mb-1">Explainable Statutory Findings:</strong>
                <p className="text-text-primary leading-relaxed">{selectedRow.prediction.explanation}</p>
              </div>
            )}

            {selectedRow.human_score !== undefined && (
              <div className="p-3 bg-surface-subtle rounded-lg border border-border text-xs flex justify-between items-center">
                <span className="font-semibold text-text-primary">Ground Truth Human Score:</span>
                <span className="font-mono font-bold text-primary text-sm">
                  {selectedRow.human_score.toFixed(1)} / 10.0
                </span>
              </div>
            )}
          </div>
        </Modal>
      )}
    </PageShell>
  );
};
