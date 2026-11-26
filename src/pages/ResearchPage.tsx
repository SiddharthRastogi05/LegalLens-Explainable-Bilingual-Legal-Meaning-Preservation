import React, { useState } from 'react';
import { PageShell } from '../components/layout/PageShell';
import type { ResearchDatasetImport } from '../types/research';
import { REFERENCE_RESEARCH_DATASET } from '../data/researchBenchmarks';
import { ResearchJsonImporter } from '../components/research/ResearchJsonImporter';
import { MetricCard } from '../components/research/MetricCard';
import { ModelComparisonTable } from '../components/research/ModelComparisonTable';
import { LanguageEvalSection } from '../components/research/LanguageEvalSection';
import { DomainGeneralizationSection } from '../components/research/DomainGeneralizationSection';
import { CounterfactualSection } from '../components/research/CounterfactualSection';
import { AblationStudySection } from '../components/research/AblationStudySection';
import { Badge } from '../components/ui/Badge';
import { BarChart3, GraduationCap, Sparkles, BookOpen } from 'lucide-react';

export const ResearchPage: React.FC = () => {
  // Initial state: Start as null to respect the required default state:
  // "Research results have not been imported yet."
  const [dataset, setDataset] = useState<ResearchDatasetImport | null>(null);

  const bestModel = dataset?.modelComparison.find((m) => !m.isBaseline);

  return (
    <PageShell className="space-y-6">
      {/* Page Header */}
      <section className="space-y-2 border-b border-border pb-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary-subtle text-primary flex items-center justify-center">
                <BarChart3 className="w-4 h-4" />
              </div>
              <h1 className="font-editorial text-2xl font-bold tracking-tight text-text-primary">
                Research & Empirical Evaluation
              </h1>
            </div>
            <p className="text-xs text-text-secondary mt-1.5 max-w-3xl leading-relaxed">
              Academic evaluation framework for CSET 346 (Bennett University). Benchmarks generic
              semantic similarity against domain-adapted JUDGEBERT IndoXLM models across bilingual corpora.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start md:self-auto">
            <Badge variant="subtle" size="sm" icon={<GraduationCap className="w-3.5 h-3.5 text-primary" />}>
              CSET 346 · Academic NLP
            </Badge>
          </div>
        </div>
      </section>

      {/* JSON Import Controller */}
      <ResearchJsonImporter
        currentDataset={dataset}
        onImportDataset={(imported) => setDataset(imported)}
        onResetEmpty={() => setDataset(null)}
        onLoadReferenceBenchmark={() => setDataset(REFERENCE_RESEARCH_DATASET)}
      />

      {/* Current State / Overview */}
      {!dataset ? (
        <section className="p-12 border border-dashed border-border rounded-legal text-center bg-surface/50 space-y-3">
          <BookOpen className="w-8 h-8 text-text-muted mx-auto" />
          <h2 className="text-sm font-semibold text-text-primary">
            Research results have not been imported yet.
          </h2>
          <p className="text-xs text-text-secondary max-w-md mx-auto leading-relaxed">
            The evaluation dashboard is ready to render empirical metrics once experimental data is supplied.
            You may import an experimental results JSON file from your Colab training run or load the reference demonstration benchmark.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => setDataset(REFERENCE_RESEARCH_DATASET)}
              className="text-xs text-primary font-semibold hover:underline inline-flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Load CSET 346 Empirical Benchmark Dataset (IndoXLM vs Baselines)
            </button>
          </div>
        </section>
      ) : (
        <div className="space-y-6">
          {/* Metadata Banner */}
          <div className="p-4 bg-surface rounded-legal border border-border shadow-subtle flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-text-primary">
                  Experiment: {dataset.experimentMetadata.runTitle}
                </span>
                <Badge variant={dataset.isUserImported ? 'warning' : 'subtle'} size="sm">
                  {dataset.isUserImported ? 'Imported Research Data' : 'CSET 346 Research Benchmark'}
                </Badge>
              </div>
              <p className="text-text-secondary mt-0.5">
                Dataset: {dataset.experimentMetadata.datasetName} · Evaluated: {dataset.experimentMetadata.evaluatedAt}
              </p>
            </div>
            <div className="text-[11px] text-text-muted font-mono">
              Evaluator: {dataset.experimentMetadata.author}
            </div>
          </div>

          {/* Top Key Metric Cards */}
          <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5">
            <MetricCard
              label="Pearson Correlation (r)"
              value={bestModel?.pearson ?? null}
              tooltip="Linear correlation between model prediction and human LMP gold scores."
              target="Target: > 0.80"
            />
            <MetricCard
              label="Spearman Rank (ρ)"
              value={bestModel?.spearman ?? null}
              tooltip="Monotonic rank order preservation correlation."
              target="Target: > 0.80"
            />
            <MetricCard
              label="Root Mean Sq. Error"
              value={bestModel?.rmse ?? null}
              tooltip="Penalizes large outlier score divergences on the 1–10 scale."
              target="Target: < 1.50"
            />
            <MetricCard
              label="Mean Absolute Error"
              value={bestModel?.mae ?? null}
              tooltip="Average point error against ground truth."
              target="Target: < 1.00"
            />
            <MetricCard
              label="Decision F1 (Macro)"
              value={bestModel?.decisionF1 ?? null}
              tooltip="Macro-averaged F1 score across Preserved, Partially Preserved, and Not Preserved."
              target="Target: > 0.85"
            />
          </section>

          {/* Section 1: Model Comparison Table */}
          <ModelComparisonTable
            data={dataset.modelComparison}
            hasData={dataset.modelComparison.length > 0}
          />

          {/* Section 2: Language Evaluation */}
          <LanguageEvalSection
            data={dataset.languageEvaluation}
            hasData={dataset.languageEvaluation.length > 0}
          />

          {/* Section 3: Domain Generalization */}
          <DomainGeneralizationSection
            data={dataset.domainGeneralization}
            hasData={dataset.domainGeneralization.length > 0}
          />

          {/* Section 4: Counterfactual Evaluation */}
          <CounterfactualSection
            data={dataset.counterfactualTesting}
            hasData={dataset.counterfactualTesting.length > 0}
          />

          {/* Section 5: Ablation Studies */}
          <AblationStudySection
            data={dataset.ablationStudies}
            hasData={dataset.ablationStudies.length > 0}
          />
        </div>
      )}
    </PageShell>
  );
};
