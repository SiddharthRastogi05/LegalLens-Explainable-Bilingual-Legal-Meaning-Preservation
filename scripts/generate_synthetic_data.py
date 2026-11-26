"""
LegalLens — Synthetic Data Generator for Legal Meaning Preservation
Generates controlled contrastive sentence pairs with fine-grained legal mutations
for fine-tuning JUDGEBERT / IndoXLM models.
"""

import json
import random

BASE_CLAUSES = [
    {
        "original": "The Tenant shall remit the monthly stipulated rent on or before the fifth day of each succeeding calendar month.",
        "language": "en",
        "domain": "tenancy",
        "mutations": [
            {
                "simplified": "The tenant will pay monthly rent by the 5th of each month.",
                "category": "none",
                "score": 9.8,
                "decision": "Preserved"
            },
            {
                "simplified": "The tenant may pay monthly rent on or before the 5th day of every month.",
                "category": "obligation_permission_shift",
                "score": 5.5,
                "decision": "Partially Preserved"
            },
            {
                "simplified": "The tenant is not required to pay monthly rent by the 5th of each month.",
                "category": "negation_contradiction",
                "score": 1.2,
                "decision": "Not Preserved"
            },
            {
                "simplified": "The tenant will pay monthly rent by the 20th of each month.",
                "category": "changed_date_deadline",
                "score": 4.5,
                "decision": "Partially Preserved"
            }
        ]
    },
    {
        "original": "किरायेदार प्रत्येक अंग्रेजी कैलेंडर माह की सातवीं तारीख को या उससे पूर्व निर्धारित मासिक किराया भूस्वामी को अदा करेगा।",
        "language": "hi",
        "domain": "tenancy",
        "mutations": [
            {
                "simplified": "किरायेदार हर महीने की 7 तारीख तक तय किया गया किराया मकान मालिक को देगा।",
                "category": "none",
                "score": 9.7,
                "decision": "Preserved"
            },
            {
                "simplified": "किरायेदार हर महीने की 7 तारीख तक किराया दे सकता है।",
                "category": "obligation_permission_shift",
                "score": 5.2,
                "decision": "Partially Preserved"
            },
            {
                "simplified": "किरायेदार हर महीने की 7 तारीख तक किराया नहीं देगा।",
                "category": "negation_contradiction",
                "score": 1.0,
                "decision": "Not Preserved"
            }
        ]
    }
]

def generate_dataset(output_path="data/synthetic_train.jsonl"):
    records = []
    for item in BASE_CLAUSES:
        orig = item["original"]
        lang = item["language"]
        dom = item["domain"]
        for m in item["mutations"]:
            records.append({
                "original": orig,
                "simplified": m["simplified"],
                "language": lang,
                "domain": dom,
                "target_error": m["category"],
                "gold_score": m["score"],
                "decision": m["decision"]
            })

    import os
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, "w", encoding="utf-8") as f:
        for r in records:
            f.write(json.dumps(r, ensure_ascii=False) + "\n")

    print(f"Generated {len(records)} training samples saved to {output_path}")

if __name__ == "__main__":
    generate_dataset()
