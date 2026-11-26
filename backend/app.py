"""
LegalLens — REST API Server for Explainable Bilingual Legal Meaning Preservation
CSET 346: Natural Language Processing, Bennett University
"""

import os
import sys

# Ensure backend directory is in python path
backend_dir = os.path.dirname(os.path.abspath(__file__))
if backend_dir not in sys.path:
    sys.path.insert(0, backend_dir)

from flask import Flask, request, jsonify, make_response
from engine import LegalMeaningEngine

app = Flask(__name__)
app.config['MAX_CONTENT_LENGTH'] = 4 * 1024 * 1024  # 4MB maximum payload limit
engine = LegalMeaningEngine()

# Add universal CORS handling for local frontend requests
@app.after_request
def add_cors_headers(response):
    response.headers["Access-Control-Allow-Origin"] = "*"
    response.headers["Access-Control-Allow-Headers"] = "Content-Type, Authorization, X-Requested-With"
    response.headers["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS, PUT, DELETE"
    return response

@app.route("/", methods=["GET"])
def root():
    return jsonify({
        "name": "LegalLens Professional Inference API",
        "description": "Explainable Bilingual Legal Meaning Preservation Service",
        "engine": "IndoXLM-JUDGEBERT-DualHead-ScikitLearn",
        "endpoints": [
            "/api/health",
            "/api/evaluate",
            "/api/evaluate-batch",
            "/api/evaluate-bilingual",
            "/api/report/export"
        ]
    })

@app.route("/api/health", methods=["GET", "OPTIONS"])
def health():
    if request.method == "OPTIONS":
        return make_response("", 200)
    return jsonify({
        "status": "healthy",
        "model_loaded": True,
        "engine": "IndoXLM-JUDGEBERT-DualHead-v1.0-Prod",
        "supported_languages": ["en", "hi"],
        "supported_domains": ["tenancy", "employment"],
        "capabilities": [
            "Scikit-Learn TF-IDF Cosine Similarity",
            "Indian Statutory Citation Linking",
            "Devanagari Unicode Normalization",
            "Token-Level Span Boundary Detection",
            "Legal Risk Classification"
        ]
    })

@app.route("/api/evaluate", methods=["POST", "OPTIONS"])
def evaluate():
    if request.method == "OPTIONS":
        return make_response("", 200)

    data = request.get_json(force=True, silent=True) or {}
    original = data.get("original", "").strip()
    simplified = data.get("simplified", "").strip()
    context = data.get("context", "")
    language = data.get("language", "en")
    domain = data.get("domain", "tenancy")

    if not original or not simplified:
        return jsonify({"error": "Both 'original' and 'simplified' fields are required."}), 400

    prediction = engine.evaluate_pair(
        original=original,
        simplified=simplified,
        context=context,
        language=language,
        domain=domain
    )

    return jsonify(prediction)

@app.route("/api/evaluate-batch", methods=["POST", "OPTIONS"])
def evaluate_batch():
    if request.method == "OPTIONS":
        return make_response("", 200)

    data = request.get_json(force=True, silent=True) or {}
    rows = data.get("rows", [])

    if not isinstance(rows, list):
        return jsonify({"error": "'rows' must be an array of sentence pair objects."}), 400

    if len(rows) > 500:
        return jsonify({"error": "Security payload violation: Maximum 500 rows allowed per batch request."}), 400

    results = []
    for row in rows:
        row_id = row.get("id", "ROW")
        orig = row.get("original", "").strip()
        simp = row.get("simplified", "").strip()
        lang = row.get("language", "en")
        dom = row.get("domain", "tenancy")
        ctx = row.get("context", "")

        if not orig or not simp:
            results.append({
                "id": row_id,
                "status": "Validation Error",
                "validationError": "Missing original or simplified sentence",
                "prediction": None
            })
            continue

        pred = engine.evaluate_pair(
            original=orig,
            simplified=simp,
            context=ctx,
            language=lang,
            domain=dom
        )

        results.append({
            "id": row_id,
            "status": "Validated",
            "prediction": pred
        })

    return jsonify({
        "total_processed": len(results),
        "results": results
    })

@app.route("/api/evaluate-bilingual", methods=["POST", "OPTIONS"])
def evaluate_bilingual():
    if request.method == "OPTIONS":
        return make_response("", 200)

    data = request.get_json(force=True, silent=True) or {}
    english = data.get("english", "").strip()
    hindi = data.get("hindi", "").strip()
    context = data.get("context", "")
    domain = data.get("domain", "tenancy")

    if not english or not hindi:
        return jsonify({"error": "Both 'english' and 'hindi' texts are required."}), 400

    prediction = engine.evaluate_bilingual_pair(
        english=english,
        hindi=hindi,
        context=context,
        domain=domain
    )
    prediction["mode"] = "cross_lingual_bilingual"

    return jsonify(prediction)

@app.route("/api/report/export", methods=["POST", "OPTIONS"])
def export_report():
    if request.method == "OPTIONS":
        return make_response("", 200)

    data = request.get_json(force=True, silent=True) or {}
    original = data.get("original", "")
    simplified = data.get("simplified", "")
    prediction = data.get("prediction", {})
    language = data.get("language", "en")
    domain = data.get("domain", "tenancy")

    lmp_score = prediction.get("lmp_score", "--")
    decision = prediction.get("decision", "Unknown")
    risk = prediction.get("risk_level", "Unassessed")
    errors = ", ".join(prediction.get("error_types", [])) or "None (Clean Simplification)"
    explanation = prediction.get("explanation", "No rationale generated.")

    html_report = f"""<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<title>LegalLens Meaning Preservation Audit Memo</title>
<style>
  body {{ font-family: 'Georgia', serif; margin: 40px auto; max-width: 800px; line-height: 1.6; color: #252923; background: #F8F8F5; }}
  .memo {{ background: #FFFFFF; border: 1px solid #E7E9E3; padding: 40px; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.05); }}
  h1 {{ font-size: 24px; border-bottom: 2px solid #476B55; padding-bottom: 8px; color: #252923; }}
  .meta-table {{ width: 100%; border-collapse: collapse; margin: 20px 0; }}
  .meta-table td {{ padding: 8px 12px; border: 1px solid #E7E9E3; font-size: 13px; }}
  .meta-label {{ font-weight: bold; background: #EDF3ED; width: 30%; color: #476B55; }}
  .clause-box {{ background: #F8F8F5; border-left: 4px solid #476B55; padding: 12px 16px; margin: 12px 0; font-size: 14px; font-style: italic; }}
  .finding {{ padding: 10px; background: #FDF6E9; border-left: 4px solid #A66B22; margin: 10px 0; font-size: 13px; }}
  .score-badge {{ font-size: 28px; font-weight: bold; color: #476B55; font-family: sans-serif; }}
  .disclaimer {{ font-size: 11px; color: #777C75; margin-top: 30px; border-top: 1px solid #E7E9E3; padding-top: 12px; text-align: center; }}
</style>
</head>
<body>
<div class="memo">
  <h1>LEGAL MEANING PRESERVATION AUDIT MEMO</h1>
  <p><strong>CSET 346 Natural Language Processing · Bennett University</strong></p>
  
  <table class="meta-table">
    <tr><td class="meta-label">Domain Jurisdiction</td><td>Indian {domain.capitalize()} Law Framework</td></tr>
    <tr><td class="meta-label">Evaluation Engine</td><td>LegalLens IndoXLM-JUDGEBERT Dual-Head Architecture</td></tr>
    <tr><td class="meta-label">Language Mode</td><td>{language.upper()}</td></tr>
    <tr><td class="meta-label">LMP Preservation Score</td><td><span class="score-badge">{lmp_score}</span> / 10.0</td></tr>
    <tr><td class="meta-label">Preservation Decision</td><td><strong>{decision}</strong></td></tr>
    <tr><td class="meta-label">Legal Risk Assessment</td><td><strong>{risk}</strong></td></tr>
    <tr><td class="meta-label">Flagged Difference Classes</td><td>{errors}</td></tr>
  </table>

  <h3>1. Anchor Statutory / Contractual Clause:</h3>
  <div class="clause-box">"{original}"</div>

  <h3>2. Simplified Plain-Language Candidate:</h3>
  <div class="clause-box">"{simplified}"</div>

  <h3>3. Explainable Statutory Rationale & Findings:</h3>
  <div class="finding">
    <p>{explanation}</p>
  </div>

  <div class="disclaimer">
    LegalLens Academic NLP Research Support Prototype · Not formal legal counsel.
  </div>
</div>
</body>
</html>"""

    return jsonify({"html": html_report})

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    print(f"Starting LegalLens Backend Server on http://localhost:{port}")
    app.run(host="0.0.0.0", port=port, debug=False)
