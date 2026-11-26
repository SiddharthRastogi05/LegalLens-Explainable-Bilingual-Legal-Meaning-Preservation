import React from 'react';
import type { LegalErrorCategory } from '../../types/analysis';
import { ERROR_CATEGORIES } from '../../utils/errorCategories';
import { AlertCircle, CheckCircle, HelpCircle } from 'lucide-react';

interface ErrorCategoryListProps {
  detectedCategories?: LegalErrorCategory[];
  isUnavailable?: boolean;
}

export const ErrorCategoryList: React.FC<ErrorCategoryListProps> = ({
  detectedCategories = [],
  isUnavailable = true,
}) => {
  const allCategories = Object.keys(ERROR_CATEGORIES) as LegalErrorCategory[];

  return (
    <div className="bg-surface rounded-legal border border-border p-5 shadow-subtle">
      <div className="flex items-center justify-between pb-3 border-b border-border">
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-text-primary">
            Legal Difference Categories
          </h4>
          <p className="text-[11px] text-text-secondary mt-0.5">
            Fine-grained legal alterations inspected by multi-task classifier
          </p>
        </div>
        <span className="text-[11px] font-mono text-text-muted bg-surface-subtle px-2 py-0.5 rounded border border-border">
          {isUnavailable ? '8 Supervised Classes' : `${detectedCategories.length} Flagged`}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-4">
        {allCategories.map((catKey) => {
          const info = ERROR_CATEGORIES[catKey];
          const isDetected = !isUnavailable && detectedCategories.includes(catKey);

          return (
            <div
              key={catKey}
              className={`p-2.5 rounded-lg border text-xs transition-colors flex items-start gap-2.5 ${
                isDetected
                  ? 'bg-status-red-subtle border-status-red-border'
                  : 'bg-surface-subtle/40 border-border/70'
              }`}
            >
              <div className="shrink-0 mt-0.5">
                {isUnavailable ? (
                  <HelpCircle className="w-3.5 h-3.5 text-text-muted" />
                ) : isDetected ? (
                  <AlertCircle className="w-3.5 h-3.5 text-status-red" />
                ) : (
                  <CheckCircle className="w-3.5 h-3.5 text-primary" />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-1">
                  <span
                    className={`font-medium truncate ${
                      isDetected ? 'text-status-red font-semibold' : 'text-text-primary'
                    }`}
                  >
                    {info.name}
                  </span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded font-mono uppercase ${
                      isUnavailable
                        ? 'text-text-muted'
                        : isDetected
                        ? 'bg-status-red text-white'
                        : 'text-primary'
                    }`}
                  >
                    {isUnavailable ? 'Pending' : isDetected ? 'Detected' : 'Preserved'}
                  </span>
                </div>
                <p className="text-[11px] text-text-secondary mt-0.5 line-clamp-1">
                  {info.shortDescription}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
