import React, { useRef, useState } from 'react';
import type { ResearchDatasetImport } from '../../types/research';
import { Upload, Download, RefreshCw, AlertCircle, FileJson, Sparkles } from 'lucide-react';
import { Button } from '../ui/Button';
import { REFERENCE_RESEARCH_DATASET } from '../../data/researchBenchmarks';

interface ResearchJsonImporterProps {
  currentDataset: ResearchDatasetImport | null;
  onImportDataset: (dataset: ResearchDatasetImport) => void;
  onResetEmpty: () => void;
  onLoadReferenceBenchmark: () => void;
}

export const ResearchJsonImporter: React.FC<ResearchJsonImporterProps> = ({
  currentDataset,
  onImportDataset,
  onResetEmpty,
  onLoadReferenceBenchmark,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.name.endsWith('.json')) {
      setErrorMessage('Please upload a valid JSON (.json) benchmark file.');
      return;
    }

    setErrorMessage(null);
    const reader = new FileReader();

    reader.onload = (event) => {
      try {
        const text = event.target?.result as string;
        const parsed = JSON.parse(text);

        // Basic Schema Validation
        if (!parsed.modelComparison || !Array.isArray(parsed.modelComparison)) {
          throw new Error('Missing "modelComparison" array in root benchmark schema.');
        }

        const importedDataset: ResearchDatasetImport = {
          schemaVersion: '1.0',
          isUserImported: true,
          experimentMetadata: {
            runTitle: parsed.experimentMetadata?.runTitle || 'User Imported Experiment',
            datasetName: parsed.experimentMetadata?.datasetName || file.name,
            evaluatedAt: parsed.experimentMetadata?.evaluatedAt || new Date().toISOString().slice(0, 10),
            author: parsed.experimentMetadata?.author || 'Uploaded by User',
            notes: parsed.experimentMetadata?.notes || 'Imported via frontend JSON validator.',
          },
          modelComparison: parsed.modelComparison || [],
          languageEvaluation: parsed.languageEvaluation || [],
          domainGeneralization: parsed.domainGeneralization || [],
          counterfactualTesting: parsed.counterfactualTesting || [],
          ablationStudies: parsed.ablationStudies || [],
        };

        onImportDataset(importedDataset);
      } catch (err: any) {
        setErrorMessage(`Schema Validation Failed: ${err.message || 'Invalid JSON format'}`);
      }
    };

    reader.readAsText(file);
  };

  const handleDownloadSchemaTemplate = () => {
    const jsonString = JSON.stringify(REFERENCE_RESEARCH_DATASET, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'legallens_research_schema_template.json');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-surface rounded-legal border border-border p-4 shadow-subtle flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        onChange={handleFileChange}
        className="hidden"
      />

      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-surface-subtle border border-border flex items-center justify-center text-primary shrink-0">
          <FileJson className="w-5 h-5" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h4 className="text-xs font-semibold text-text-primary">
              Research Metrics Dataset Controller
            </h4>
            {currentDataset && (
              <span
                className={`text-[10px] px-2 py-0.5 rounded font-mono ${
                  currentDataset.isUserImported
                    ? 'bg-status-amber-subtle text-status-amber border border-status-amber-border'
                    : 'bg-primary-subtle text-primary border border-primary-border'
                }`}
              >
                {currentDataset.isUserImported
                  ? 'User-Imported JSON Data'
                  : 'CSET 346 Research Benchmark'}
              </span>
            )}
          </div>
          <p className="text-[11px] text-text-secondary mt-0.5">
            {currentDataset
              ? `Active: ${currentDataset.experimentMetadata.runTitle} (${currentDataset.experimentMetadata.evaluatedAt})`
              : 'Current state: Research results have not been imported yet.'}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handleDownloadSchemaTemplate}
          icon={<Download className="w-3.5 h-3.5 text-text-secondary" />}
        >
          JSON Schema
        </Button>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => fileInputRef.current?.click()}
          icon={<Upload className="w-3.5 h-3.5 text-primary" />}
        >
          Import Results JSON
        </Button>

        {!currentDataset ? (
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={onLoadReferenceBenchmark}
            icon={<Sparkles className="w-3.5 h-3.5" />}
          >
            Load CSET 346 Benchmark
          </Button>
        ) : (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onResetEmpty}
            icon={<RefreshCw className="w-3.5 h-3.5" />}
          >
            Reset to Empty
          </Button>
        )}
      </div>

      {errorMessage && (
        <div className="w-full mt-2 p-2.5 bg-status-red-subtle border border-status-red-border rounded text-xs text-status-red flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}
    </div>
  );
};
