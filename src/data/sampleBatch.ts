import type { BatchRow } from '../types/analysis';

export const OFFICIAL_BENCHMARK_BATCH_ROWS: BatchRow[] = [
  {
    id: 'MTA-001',
    original: 'The Tenant shall remit monthly rent on or before the 5th day of each calendar month.',
    simplified: 'The tenant will pay monthly rent by the 5th of each month.',
    language: 'en',
    domain: 'tenancy',
    context: 'Model Tenancy Act 2021 Clause 4.1',
    human_score: 9.8,
    status: 'Awaiting Model',
    prediction: null,
  },
  {
    id: 'MTA-002',
    original: 'The Lessee shall not assign, sublet, or part with possession of the premises.',
    simplified: 'The tenant may sublet the property without landlord consent.',
    language: 'en',
    domain: 'tenancy',
    context: 'Section 7 Subletting Prohibition Covenant',
    human_score: 1.5,
    status: 'Awaiting Model',
    prediction: null,
  },
  {
    id: 'MTA-003',
    original: 'Either party may terminate this agreement by providing thirty (30) days notice in writing.',
    simplified: 'Either party may terminate the contract with 15 days written notice.',
    language: 'en',
    domain: 'tenancy',
    context: 'Section 21 & Transfer of Property Act Sec 106 Notice',
    human_score: 4.2,
    status: 'Awaiting Model',
    prediction: null,
  },
  {
    id: 'MTA-004',
    original: 'The Landlord shall return the security deposit within thirty days of peaceful handover, less lawful deductions.',
    simplified: 'The landlord will refund the security deposit within 30 days of moving out, after deducting valid repair costs.',
    language: 'en',
    domain: 'tenancy',
    context: 'Model Tenancy Act 2021 Section 11',
    human_score: 9.5,
    status: 'Awaiting Model',
    prediction: null,
  },
  {
    id: 'MTA-005',
    original: 'किरायेदार प्रत्येक माह की सातवीं तारीख तक मासिक किराया भूस्वामी को अदा करेगा।',
    simplified: 'किरायेदार हर महीने की 7 तारीख तक किराया मकान मालिक को देगा।',
    language: 'hi',
    domain: 'tenancy',
    context: 'आदर्श किराया अधिनियम धारा 8',
    human_score: 9.6,
    status: 'Awaiting Model',
    prediction: null,
  },
  {
    id: 'ICA-006',
    original: 'The Employee shall not disclose confidential proprietary source code during or after employment.',
    simplified: 'The employee is free to discuss company source code with subsequent employers.',
    language: 'en',
    domain: 'employment',
    context: 'NDA Clause 8 Confidentiality & Trade Secrets',
    human_score: 1.0,
    status: 'Awaiting Model',
    prediction: null,
  },
];

export const CSV_BENCHMARK_TEMPLATE_STRING = `original,simplified,language,domain,context
"The Tenant shall remit monthly rent on or before the 5th day of each calendar month.","The tenant will pay monthly rent by the 5th of each month.",en,tenancy,"Model Tenancy Act 2021 Clause 4.1"
"The Lessee shall not assign, sublet, or part with possession of the premises.","The tenant may sublet the property without landlord consent.",en,tenancy,"Clause 12.1 Non-Assignment Covenant"
"Either party may terminate this agreement by providing thirty (30) days notice in writing.","Either party may terminate the contract with 15 days written notice.",en,tenancy,"Clause 16.2 Notice Termination"
"किरायेदार प्रत्येक माह की सातवीं तारीख तक मासिक किराया भूस्वामी को अदा करेगा।","किरायेदार हर महीने की 7 तारीख तक किराया मकान मालिक को देगा।",hi,tenancy,"किराया समझौता धारा 3"
"The Employee may resign by tendering two months notice.","The employee can resign with 2 months notice provided they never work in NLP again.",en,employment,"Employment Clause 9"
`;

// Backwards compatibility aliases
export const SAMPLE_BATCH_ROWS = OFFICIAL_BENCHMARK_BATCH_ROWS;
export const CSV_SAMPLE_TEMPLATE_STRING = CSV_BENCHMARK_TEMPLATE_STRING;
