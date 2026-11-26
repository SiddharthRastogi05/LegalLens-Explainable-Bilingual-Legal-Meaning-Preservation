import React, { useRef, useState } from 'react';
import Papa from 'papaparse';
import { UploadCloud, FileSpreadsheet, AlertTriangle, X, Download } from 'lucide-react';
import { Button } from '../ui/Button';
import type { BatchRow } from '../../types/analysis';
import { CSV_SAMPLE_TEMPLATE_STRING } from '../../data/sampleBatch';
import { MAX_BATCH_ROWS, sanitizeLegalTextInput } from '../../utils/security';

interface CsvUploaderProps {
  onDataParsed: (rows: BatchRow[], fileName: string) => void;
  onClear: () => void;
  fileName?: string;
  rowCount?: number;
}

export const CsvUploader: React.FC<CsvUploaderProps> = ({
  onDataParsed,
  onClear,
  fileName,
  rowCount,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [parseError, setParseError] = useState<string | null>(null);

  const handleFileProcess = (file: File) => {
    if (!file.name.endsWith('.csv')) {
      setParseError('Invalid file type. Please upload a CSV (.csv) file.');
      return;
    }

    setParseError(null);

    Papa.parse<Record<string, string>>(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const headers = results.meta.fields || [];
        const lowerHeaders = headers.map((h) => h.toLowerCase().trim());

        // Validate required headers
        if (!lowerHeaders.includes('original') || !lowerHeaders.includes('simplified')) {
          setParseError(
            'Missing required CSV columns. Required headers: "original", "simplified". Found: ' +
              headers.join(', ')
          );
          return;
        }

        const origKey = headers.find((h) => h.toLowerCase().trim() === 'original') || 'original';
        const simpKey = headers.find((h) => h.toLowerCase().trim() === 'simplified') || 'simplified';
        const langKey = headers.find((h) => h.toLowerCase().trim() === 'language');
        const domKey = headers.find((h) => h.toLowerCase().trim() === 'domain');
        const ctxKey = headers.find((h) => h.toLowerCase().trim() === 'context');
        const scoreKey = headers.find((h) => h.toLowerCase().trim() === 'human_score');
        const idKey = headers.find((h) => h.toLowerCase().trim() === 'id');

        const parsedRows: BatchRow[] = [];

        const validData = results.data.slice(0, MAX_BATCH_ROWS);
        if (results.data.length > MAX_BATCH_ROWS) {
          setParseError(`Security safeguard applied: Dataset capped to ${MAX_BATCH_ROWS} rows for browser memory and zero-leakage security.`);
        }

        validData.forEach((row, index) => {
          const original = sanitizeLegalTextInput(row[origKey] || '').trim();
          const simplified = sanitizeLegalTextInput(row[simpKey] || '').trim();

          if (!original && !simplified) return; // Skip totally empty row

          const rowId = (idKey && row[idKey]) || `ROW-${String(index + 1).padStart(3, '0')}`;
          const language = (langKey && row[langKey]?.toLowerCase() === 'hi') ? 'hi' : 'en';
          const domain = (domKey && row[domKey]?.toLowerCase() === 'employment') ? 'employment' : 'tenancy';
          const context = ctxKey ? row[ctxKey] : undefined;
          const human_score = scoreKey && !isNaN(Number(row[scoreKey])) ? Number(row[scoreKey]) : undefined;

          let status: BatchRow['status'] = 'Awaiting Model';
          let validationError: string | undefined = undefined;

          if (!original || !simplified) {
            status = 'Validation Error';
            validationError = !original ? 'Missing original text' : 'Missing simplified text';
          }

          parsedRows.push({
            id: rowId,
            original,
            simplified,
            language,
            domain,
            context,
            human_score,
            status,
            validationError,
            prediction: null, // Strictly null: no fake predictions
          });
        });

        if (parsedRows.length === 0) {
          setParseError('The uploaded CSV file contained no valid sentence pairs.');
          return;
        }

        onDataParsed(parsedRows, file.name);
      },
      error: (error) => {
        setParseError(`CSV Parsing Error: ${error.message}`);
      },
    });
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileProcess(e.dataTransfer.files[0]);
    }
  };

  const handleDownloadSample = () => {
    const blob = new Blob([CSV_SAMPLE_TEMPLATE_STRING], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'legallens_batch_template.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-3">
      {/* Upload Box */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`relative border-2 border-dashed rounded-legal p-7 text-center transition-all bg-surface ${
          isDragging
            ? 'border-primary bg-primary-subtle/40 ring-2 ring-primary/20'
            : 'border-border hover:border-primary/40'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".csv"
          className="hidden"
          onChange={(e) => {
            if (e.target.files && e.target.files[0]) {
              handleFileProcess(e.target.files[0]);
            }
          }}
        />

        <div className="flex flex-col items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-primary-subtle text-primary flex items-center justify-center mb-3 shadow-subtle">
            <UploadCloud className="w-6 h-6" />
          </div>

          <h4 className="text-sm font-semibold text-text-primary mb-1">
            Drag and drop your batch CSV file here, or{' '}
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="text-primary hover:underline font-semibold cursor-pointer"
            >
              browse
            </button>
          </h4>

          <p className="text-xs text-text-secondary max-w-md mx-auto mb-3">
            Supported columns: <code className="font-mono font-semibold text-text-primary">original*</code>,{' '}
            <code className="font-mono font-semibold text-text-primary">simplified*</code>, language, domain, context, human_score. Client-side parsed only.
          </p>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleDownloadSample}
              icon={<Download className="w-3.5 h-3.5 text-text-secondary" />}
            >
              Download Sample CSV Template
            </Button>
          </div>
        </div>
      </div>

      {/* Parse Error Notification */}
      {parseError && (
        <div className="p-3 bg-status-red-subtle border border-status-red-border rounded-lg text-xs text-status-red flex items-start gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
          <div className="flex-1">{parseError}</div>
          <button onClick={() => setParseError(null)} className="p-0.5">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Active File Bar */}
      {fileName && (
        <div className="flex items-center justify-between p-3 bg-primary-subtle border border-primary-border rounded-lg text-xs">
          <div className="flex items-center gap-2.5">
            <FileSpreadsheet className="w-4 h-4 text-primary shrink-0" />
            <div>
              <span className="font-semibold text-text-primary">{fileName}</span>
              <span className="text-text-secondary ml-2 font-mono">
                ({rowCount} rows parsed client-side)
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClear}
            className="text-text-secondary hover:text-text-primary text-xs inline-flex items-center gap-1 p-1 hover:bg-surface rounded"
            title="Remove file"
          >
            <X className="w-3.5 h-3.5" /> Remove file
          </button>
        </div>
      )}
    </div>
  );
};
