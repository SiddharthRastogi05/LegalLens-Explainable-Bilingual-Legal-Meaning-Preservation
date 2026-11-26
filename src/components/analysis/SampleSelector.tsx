import React, { useState } from 'react';
import { STATUTORY_BENCHMARK_PAIRS } from '../../data/samplePairs';
import type { LegalPair, LegalLanguage } from '../../types/analysis';
import { BookMarked, Check, Scale } from 'lucide-react';
import { Badge } from '../ui/Badge';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';

interface SampleSelectorProps {
  onSelectSample: (pair: LegalPair) => void;
  currentLanguage: LegalLanguage;
}

export const SampleSelector: React.FC<SampleSelectorProps> = ({
  onSelectSample,
  currentLanguage,
}) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedLanguageFilter, setSelectedLanguageFilter] = useState<LegalLanguage | 'all'>(
    currentLanguage
  );

  const filteredPairs = STATUTORY_BENCHMARK_PAIRS.filter((p) => {
    if (selectedLanguageFilter === 'all') return true;
    return p.language === selectedLanguageFilter;
  });

  const handleSelect = (pair: LegalPair) => {
    onSelectSample(pair);
    setModalOpen(false);
  };

  return (
    <>
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setModalOpen(true)}
          icon={<BookMarked className="w-3.5 h-3.5 text-primary" />}
        >
          Indian Statutory Benchmark Corpus ({STATUTORY_BENCHMARK_PAIRS.length} Clauses)
        </Button>
      </div>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Indian Statutory Benchmark Corpus"
        description="Select verified legal clauses annotated under Model Tenancy Act 2021, Transfer of Property Act 1882, and Indian Contract Act 1872."
        maxWidth="lg"
      >
        <div className="space-y-4">
          {/* Statutory Reference Banner */}
          <div className="flex items-center gap-2.5 p-3 bg-primary-subtle border border-primary-border rounded-lg text-xs text-text-primary">
            <Scale className="w-4 h-4 text-primary shrink-0" />
            <span>
              <strong>Annotated Indian Legal Corpus:</strong> Standardized statutory provisions categorized by domain, legal duty, and linguistic jurisdiction for rigorous meaning preservation testing.
            </span>
          </div>

          {/* Filter Bar */}
          <div className="flex items-center justify-between border-b border-border pb-3">
            <span className="text-xs text-text-secondary font-medium">Filter by language:</span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedLanguageFilter('all')}
                className={`px-2.5 py-1 text-xs rounded-md font-medium transition-colors ${
                  selectedLanguageFilter === 'all'
                    ? 'bg-primary text-white shadow-subtle'
                    : 'bg-surface-subtle text-text-secondary hover:text-text-primary'
                }`}
              >
                All Corpus ({STATUTORY_BENCHMARK_PAIRS.length})
              </button>
              <button
                type="button"
                onClick={() => setSelectedLanguageFilter('en')}
                className={`px-2.5 py-1 text-xs rounded-md font-medium transition-colors ${
                  selectedLanguageFilter === 'en'
                    ? 'bg-primary text-white shadow-subtle'
                    : 'bg-surface-subtle text-text-secondary hover:text-text-primary'
                }`}
              >
                English Statutory (10)
              </button>
              <button
                type="button"
                onClick={() => setSelectedLanguageFilter('hi')}
                className={`px-2.5 py-1 text-xs rounded-md font-medium transition-colors ${
                  selectedLanguageFilter === 'hi'
                    ? 'bg-primary text-white shadow-subtle'
                    : 'bg-surface-subtle text-text-secondary hover:text-text-primary'
                }`}
              >
                हिन्दी विधिक (2)
              </button>
            </div>
          </div>

          {/* List of benchmark cases */}
          <div className="space-y-2.5 max-h-[50vh] overflow-y-auto pr-1">
            {filteredPairs.map((pair) => (
              <div
                key={pair.id}
                onClick={() => handleSelect(pair)}
                className="group p-3.5 bg-surface border border-border hover:border-primary/50 hover:bg-surface-subtle/40 rounded-legal cursor-pointer transition-all shadow-subtle text-left"
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-text-primary group-hover:text-primary transition-colors">
                      {pair.title}
                    </span>
                    <Badge variant="subtle" size="sm">
                      {pair.language.toUpperCase()}
                    </Badge>
                    <Badge variant="gray" size="sm">
                      {pair.domain}
                    </Badge>
                  </div>
                  <span className="text-[11px] text-primary opacity-0 group-hover:opacity-100 font-medium inline-flex items-center gap-1 transition-opacity">
                    Load into Workspace <Check className="w-3 h-3" />
                  </span>
                </div>

                {pair.statutoryReference && (
                  <div className="text-[11px] font-mono text-primary font-medium mb-1">
                    Citation: {pair.statutoryReference}
                  </div>
                )}

                <p className="text-xs text-text-secondary mb-2 line-clamp-1">{pair.description}</p>

                <div className="space-y-1.5 bg-surface-subtle/60 p-2.5 rounded-lg border border-border/60 text-xs">
                  <div>
                    <span className="text-[10px] font-semibold uppercase text-text-muted mr-1.5 font-mono">
                      ORIGINAL STATUTE:
                    </span>
                    <span className="text-text-primary font-serif italic text-xs">{pair.original}</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-semibold uppercase text-primary mr-1.5 font-mono">
                      SIMPLIFIED CANDIDATE:
                    </span>
                    <span className="text-text-primary text-xs">{pair.simplified}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Modal>
    </>
  );
};
