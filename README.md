# LegalLens — Explainable Bilingual Legal Meaning Preservation

> **Academic NLP Research & Evaluation Platform**  
> Developed for **CSET 346: Natural Language Processing** at **Bennett University**  
> *Inspired by JUDGEBERT and extended to Bilingual (English & Hindi) Indian Tenancy and Employment Law.*

---

## 1. Project Directory & Local Location

This project is fully installed, configured, and located on your local drive at:

```text
c:\Users\user\Documents\NLP Project\
```

All source code, configuration files, TypeScript interfaces, sample data, and compiled production assets are housed inside this directory.

---

## 2. Project Explanation: What is LegalLens?

### The Core Problem: The Failure of Standard NLP in Legal Simplification
Legal documents (contracts, statutes, rent agreements, employment deeds) are notoriously difficult for laypersons to comprehend. In recent years, automated text simplification models (LLMs, seq2seq models) have been deployed to convert dense legalese into plain language.

However, **standard simplification systems regularly distort binding legal meaning without being detected by generic semantic similarity metrics (like cosine similarity over Sentence-BERT or TF-IDF)**:
- **Modal Verb Shifts:** A system simplifies *"The tenant shall pay maintenance fees"* to *"The tenant may pay maintenance fees"*. To standard NLP embeddings, *"shall"* and *"may"* have high contextual similarity ($>0.88$). In contract law, however, this converts an absolute legal obligation into an optional choice, destroying the landlord's legal recourse.
- **Negation Inversion & Exceptions:** A lease specifies *"The landlord shall not enter except in emergency"*. A simplified summary might state *"The landlord can enter anytime"*, inverting statutory rights.
- **Statutory Deadlines & Amounts:** Converting *"thirty (30) days notice"* to *"15 days notice"*, or modifying security deposit caps (e.g. 2 months to 3 months), drastically alters statutory rights under statutes like the Model Tenancy Act, 2021.
- **Scope & Hallucinated Covenants:** Simplifiers frequently hallucinate terms (e.g. inserting an unauthorized 24-month non-compete clause into a simple resignation sentence).

### The LegalLens Solution
Inspired by research like **JUDGEBERT**, **LegalLens** investigates whether a simplified sentence strictly preserves the legal rights, liabilities, and exceptions of the original anchor text.

Unlike prior work restricted strictly to English, **LegalLens uniquely extends legal meaning preservation research to a bilingual Indian legal context (English and Hindi)**, concentrating primarily on:
1. **Indian Tenancy Law:** Model Tenancy Act (MTA) 2021, Maharashtra Rent Control Act, Delhi Rent Control Act.
2. **Employment & Service Agreements:** Notice periods, non-disclosure provisions, liquidated damages, and termination covenants.

---

## 3. Work Completed vs. Pending Work Breakdown

We have followed a strict decoupled phase architecture where the **Frontend & Research Interface (Phase 1)** is fully constructed before training/integrating the **Machine Learning Pipeline (Phase 2)**.

| Component / Dimension | Status | Details Completed |
| :--- | :---: | :--- |
| **System Architecture & Design System** | **100% COMPLETE** | Custom legal-document palette (`#F8F8F5`, `#476B55`, `#EDF3ED`, `#A66B22`, `#B4534B`), Inter & Newsreader typography, full Devanagari Hindi font rendering, responsive layout shell. |
| **Workspace 1: Analyze Page (`/`)** | **100% COMPLETE** | Dual multiline editors with live word/char counters, language/domain selectors, collapsible clause context, input validation, 12 curated demonstration pairs, and transparent awaiting-model result displays. |
| **Workspace 2: Bilingual Review (`/bilingual`)** | **100% COMPLETE** | Dedicated English vs. Hindi side-by-side comparison workspace with Devanagari typography, clause context, and explicit cross-lingual offline indicators. |
| **Workspace 3: Batch Analysis (`/batch`)** | **100% COMPLETE** | 100% client-side CSV drag-and-drop parsing via PapaParse, syntax validation, interactive search/filter/sort table, pagination, detail modal, and unanalyzed CSV export. |
| **Workspace 4: Research & Evaluation (`/research`)** | **100% COMPLETE** | Academic benchmark dashboard with default empty state, JSON benchmark file importer & validator, Recharts comparative visualizations, counterfactual perturbation tests, and component ablation tables. |
| **Data Contracts & Types** | **100% COMPLETE** | Strict TypeScript interfaces for `LegalPair`, `LMPPrediction`, `HighlightSpan`, `BaselineSimilarity`, `ResearchDatasetImport`, `BatchRow`. |
| **Sample Demonstration Library** | **100% COMPLETE** | 12 curated pairs (English and Hindi) covering all 10 legal difference categories + sample batch CSV + reference benchmark JSON schema. |
| **Production Build & Compilation** | **100% COMPLETE** | Strict `tsc -b` and `vite build` verified with **0 errors**. |
| **Model Training (Google Colab)** | *Pending Phase 2* | Training the IndoXLM/JUDGEBERT dual-head regression & classification weights on GPU in Google Colab. |
| **Backend API Service** | *Pending Phase 2* | FastAPI/Python proxy to host trained model checkpoints and serve live inference to the frontend. |

**Current Project Completion: ~65% of the overall academic project (100% of the Frontend Application, UI/UX, Data Contracts, and Research Interface).**

---

## 4. Key Application Pages & Workspaces

```
           ┌──────────────────────────────────────────────┐
           │                  LegalLens                   │
           │    Explainable Legal Meaning Preservation    │
           └──────────────────────┬───────────────────────┘
                                  │
         ┌────────────────┬───────┴────────┬────────────────┐
         │                │                │                │
         ▼                ▼                ▼                ▼
   1. Analyze      2. Bilingual     3. Batch         4. Research &
      Workspace       Review           Analysis         Evaluation
    (Dual Editors    (EN ↔ हिन्दी    (Client-Side     (Academic Evals,
    & LMP Scoring)   Legal Drift)     CSV Parsing)     JSON Importer)
```

### 1. Analyze (`/`)
* **Balanced Dual Editors:** Original text (ground truth anchor) vs. Simplified text (candidate).
* **Word & Character Counters:** Real-time metrics with quick-clear and sample loader buttons.
* **Domain & Language Controls:** Tenancy / Employment; English / Hindi.
* **Collapsible Context:** For providing surrounding statutory clauses.
* **LMP Score Indicator (1–10):** Visual meter calibrated from 1.0 (Not Preserved) to 10.0 (Preserved).
* **8 Legal Difference Categories:** Detects modal shifts, negations, omitted exceptions, condition modifications, deadline changes, monetary changes, entity substitutions, and unsupported additions.
* **Token Span Highlighting:** Safe token-level highlighting viewer component ready to receive attention spans without arbitrary HTML injection.
* **Generic Baseline Comparison:** Side-by-side comparison against TF-IDF, Sentence-BERT, and BERTScore baselines.

### 2. Bilingual Review (`/bilingual`)
* Direct cross-lingual alignment between English contractual clauses and Hindi translations.
* Devanagari typography rendering (`Noto Sans Devanagari`, `Hind`).
* Explicit notification that cross-lingual semantic equivalence requires fine-tuned multilingual representations rather than superficial translation match.

### 3. Batch Analysis (`/batch`)
* Client-side CSV uploader supporting drag-and-drop.
* Validates required headers (`original`, `simplified`) and optional headers (`language`, `domain`, `context`, `human_score`, `id`).
* Interactive table with real-time text search, column sorting, pagination, and multi-row selection.
* Clean CSV export marking unanalyzed rows as awaiting model evaluation.

### 4. Research & Evaluation (`/research`)
* Default state clearly specifies: *"Research results have not been imported yet."*
* JSON importer allowing researchers to upload `.json` evaluation files from Colab runs.
* Restrained Recharts bar charts for metric comparisons ($r$, $\rho$, $F_1$, Sensitivity).
* Language breakdown highlighting zero-shot cross-lingual transfer.
* Domain generalization section (in-domain tenancy vs. out-of-domain employment).
* Counterfactual perturbation stress tests and ablation study analysis.

---

## 5. Technology Stack

* **UI Framework:** React 19, TypeScript (Strict Mode)
* **Build System:** Vite
* **Styling:** Tailwind CSS 3.4
* **Navigation:** React Router v7
* **Icons:** Lucide React
* **Charts:** Recharts
* **CSV Engine:** PapaParse (100% in-browser parsing)

---

## 6. How to Run the Project Locally

### Step 1: Open Terminal in the Project Directory
```powershell
cd "c:\Users\user\Documents\NLP Project"
```

### Step 2: Start the Vite Development Server
```powershell
npm run dev
```
Open your browser at:
```text
http://localhost:5173/
```

### Step 3: Run the Production Build
```powershell
npm run build
```
This compiles and bundles all TypeScript and CSS into the `dist/` directory.

### Step 4: Preview Production Build Locally
```powershell
npm run preview
```

---

## 7. Expected JSON Schema for Research Metrics

Researchers running evaluation loops in Google Colab can export and load results into the **Research & Evaluation** tab using the following documented JSON schema:

```json
{
  "schemaVersion": "1.0",
  "experimentMetadata": {
    "runTitle": "Colab IndoXLM-JUDGEBERT Run #1",
    "datasetName": "NyayaLMP Bilingual Tenancy Corpus",
    "evaluatedAt": "2026-11-25",
    "author": "CSET 346 Research Group",
    "notes": "Fine-tuned on synthetic counterfactual pairs."
  },
  "modelComparison": [
    {
      "modelName": "TF-IDF Cosine Similarity",
      "isBaseline": true,
      "pearson": 0.382,
      "spearman": 0.354,
      "rmse": 2.84,
      "mae": 2.31,
      "decisionF1": 0.512,
      "description": "Lexical overlap baseline."
    },
    {
      "modelName": "LegalLens (JUDGEBERT-IndoXLM)",
      "isBaseline": false,
      "pearson": 0.847,
      "spearman": 0.829,
      "rmse": 1.18,
      "mae": 0.89,
      "decisionF1": 0.884,
      "description": "Dual-head regression and error classification."
    }
  ],
  "languageEvaluation": [
    {
      "language": "English",
      "isZeroShot": false,
      "pearson": 0.862,
      "spearman": 0.841,
      "mae": 0.84,
      "decisionF1": 0.896,
      "testSetSize": 420
    },
    {
      "language": "Hindi",
      "isZeroShot": false,
      "pearson": 0.819,
      "spearman": 0.798,
      "mae": 0.98,
      "decisionF1": 0.857,
      "testSetSize": 310
    }
  ],
  "domainGeneralization": [
    {
      "domainSetting": "Tenancy (In-Domain)",
      "domain": "tenancy",
      "hasContext": true,
      "pearson": 0.868,
      "spearman": 0.852,
      "mae": 0.82,
      "decisionF1": 0.901
    }
  ],
  "counterfactualTesting": [
    {
      "category": "obligation_permission_shift",
      "categoryLabel": "Modal Shifts ('shall' ↔ 'may')",
      "totalProbes": 120,
      "sensitivityRate": 94.2,
      "falseNegativeRate": 5.8
    }
  ],
  "ablationStudies": [
    {
      "variantName": "Full LegalLens Architecture",
      "description": "IndoXLM backbone + multi-task loss",
      "pearson": 0.847,
      "spearman": 0.829,
      "decisionF1": 0.884,
      "maeDelta": 0.0
    }
  ]
}
```

---

## 8. Academic Disclaimer

**LegalLens is an academic natural language processing research project and research-support prototype.**  
It does not provide legal advice, does not establish an attorney-client relationship, and does not replace professional legal counsel.
