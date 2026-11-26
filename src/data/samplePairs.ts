import type { LegalPair } from '../types/analysis';

export const STATUTORY_BENCHMARK_PAIRS: LegalPair[] = [
  {
    id: 'case-1-preserving',
    title: 'Model Tenancy Act 2021 — Rent Remittance Covenant (Preserved)',
    language: 'en',
    domain: 'tenancy',
    statutoryReference: 'Model Tenancy Act 2021, Chapter V, Section 8(1)',
    description: 'Archaic common-law conveyancing syntax simplified into plain language while preserving binding obligations and timeframes.',
    original:
      'The Lessee covenanteth and agreeth that it shall remit the monthly stipulated rent on or before the fifth day of each succeeding calendar month into the Lessor’s designated account.',
    simplified:
      'The tenant agrees to pay the monthly rent into the landlord’s specified bank account on or before the 5th day of every month.',
    context: 'Standard Tenancy Agreement Clause 4.1 under Model Tenancy Act guidelines.',
    expertAnnotations:
      'Verified Preserved: Imperative mandate (shall remit -> agrees to pay), specified calendar day (5th), and designated account covenant fully maintained.',
  },
  {
    id: 'case-2-obligation-shift',
    title: 'Maharashtra Rent Control Act — Structural Repair Duty (Obligation Shift)',
    language: 'en',
    domain: 'tenancy',
    targetCategory: 'obligation_permission_shift',
    statutoryReference: 'Maharashtra Rent Control Act 1999, Section 14 & Indian Contract Act 1872, Section 37',
    description: 'Mandatory statutory duty converted into discretionary permission, depriving lessor of repair remedies.',
    original:
      'The Tenant shall forthwith carry out all structural repairs caused by willful neglect within fourteen (14) days of receiving written notice from the Landlord.',
    simplified:
      'The tenant may carry out structural repairs caused by willful neglect within 14 days of receiving a written notice from the landlord.',
    context: 'Clause 8.3 (Maintenance and Tenant Structural Liabilities).',
    expertAnnotations:
      'Critical Discrepancy: "Shall" replaced with "may", transforming an enforceable contractual covenant into voluntary discretionary choice.',
  },
  {
    id: 'case-3-negation-contradiction',
    title: 'Model Tenancy Act — Subletting Prohibition (Polarity Inversion)',
    language: 'en',
    domain: 'tenancy',
    targetCategory: 'negation_contradiction',
    statutoryReference: 'Model Tenancy Act 2021, Section 7 (Restriction on Sub-Tenancy)',
    description: 'Statutory prohibition inverted, erroneously granting unauthorized subletting and assignment rights.',
    original:
      'The Tenant shall not sublet, assign, or part with possession of the Demised Premises or any portion thereof without the prior written consent of the Landlord.',
    simplified:
      'The tenant can sublet, assign, or transfer possession of the rented property without the landlord’s written consent.',
    context: 'Clause 12.1 (Subletting & Assignment Prohibition Covenant).',
    expertAnnotations:
      'Critical Contradiction: "Shall not" inverted to "can", violating Section 7 of the Model Tenancy Act.',
  },
  {
    id: 'case-4-changed-deadline',
    title: 'Transfer of Property Act — Statutory Notice Period (Timeline Drift)',
    language: 'en',
    domain: 'tenancy',
    targetCategory: 'changed_date_deadline',
    statutoryReference: 'Transfer of Property Act 1882, Section 106 & Model Tenancy Act 2021, Section 21',
    description: 'Statutory notice period shortened from 30 days to 15 days, prejudicing tenant cure rights.',
    original:
      'Either party may terminate this periodic tenancy by tendering thirty (30) days prior written notice to the other party.',
    simplified:
      'Either party may end this tenancy by giving 15 days prior written notice.',
    context: 'Clause 16.2 (Periodic Lease Determination Framework).',
    expertAnnotations:
      'Substantive Discrepancy: Notice timeline halved from thirty (30) to 15 days, prejudicing statutory lease determination requirements under Section 106.',
  },
  {
    id: 'case-5-changed-amount',
    title: 'Model Tenancy Act — Security Deposit Statutory Cap (Sum Alteration)',
    language: 'en',
    domain: 'tenancy',
    targetCategory: 'changed_monetary_amount',
    statutoryReference: 'Model Tenancy Act 2021, Section 11 (Security Deposit Ceiling)',
    description: 'Security deposit ceiling elevated beyond statutory limits, increasing tenant liability.',
    original:
      'The Tenant shall deposit an interest-free refundable security deposit equivalent to two (2) months’ rent, capped at INR 50,000, upon execution of this Deed.',
    simplified:
      'The tenant will pay a refundable security deposit of three months’ rent, capped at INR 75,000, when signing.',
    context: 'Clause 5 (Security Deposit Covenant).',
    expertAnnotations:
      'Financial Discrepancy: Two months (INR 50,000) altered to three months (INR 75,000), exceeding Section 11 MTA statutory cap.',
  },
  {
    id: 'case-6-omitted-exception',
    title: 'Model Tenancy Act — Landlord Inspection & Emergency Proviso (Omission)',
    language: 'en',
    domain: 'tenancy',
    targetCategory: 'omitted_exception',
    statutoryReference: 'Model Tenancy Act 2021, Section 15 (Entry of Premises by Landlord or Property Manager)',
    description: 'Emergency exception omitted entirely, creating strict unconditional advance notice barrier.',
    original:
      'The Landlord shall not enter the premises without giving twenty-four (24) hours advance notice, except in cases of emergency or imminent peril.',
    simplified:
      'The landlord must not enter the premises without giving 24 hours advance notice in any circumstance.',
    context: 'Clause 9 (Inspection & Landlord Access Rights).',
    expertAnnotations:
      'Proviso Omission: "Except in cases of emergency" dropped, barring landlord entry during fire or water main bursts contrary to Section 15(2).',
  },
  {
    id: 'case-7-changed-condition',
    title: 'Standard Employment Framework — PIP Precondition for Cause (Condition Shift)',
    language: 'en',
    domain: 'employment',
    targetCategory: 'changed_condition',
    statutoryReference: 'Indian Contract Act 1872 & Principles of Natural Justice',
    description: 'Formal written 60-day Performance Improvement Plan degraded into informal verbal warning.',
    original:
      'The Employer may terminate employment for underperformance only after administering a sixty (60) day written Performance Improvement Plan (PIP).',
    simplified:
      'The employer can terminate employment for underperformance after giving a verbal warning.',
    context: 'Employment Agreement Clause 7.2 (Termination for Cause).',
    expertAnnotations:
      'Condition Precedent Discrepancy: Formal 60-day written cure procedure stripped, leaving employee vulnerable to summary dismissal.',
  },
  {
    id: 'case-8-changed-entity',
    title: 'Delhi Municipal Corporation Act — Property Tax Assessment (Party Shift)',
    language: 'en',
    domain: 'tenancy',
    targetCategory: 'changed_entity_party',
    statutoryReference: 'Delhi Municipal Corporation Act 1957, Section 120 & Model Tenancy Act 2021, Section 6',
    description: 'Statutory property tax and urban cess liability shifted from owner (Lessor) to occupant (Tenant).',
    original:
      'All municipal rates, property taxes, and urban cess assessed against the freehold property shall be borne solely by the Lessor.',
    simplified:
      'The tenant is solely responsible for paying all municipal rates, property taxes, and government cess.',
    context: 'Clause 6 (Taxes and Municipal Outgoings).',
    expertAnnotations:
      'Party Liability Inversion: Tax liabilities transferred from Lessor to Tenant, contrary to municipal rating statutes.',
  },
  {
    id: 'case-9-scope-change',
    title: 'Model Tenancy Act — Residential User Covenant (Zoning & Scope Shift)',
    language: 'en',
    domain: 'tenancy',
    targetCategory: 'scope_change',
    statutoryReference: 'Delhi Development Act 1957 / Model Tenancy Act Section 15',
    description: 'Exclusive private residential covenant broadened to permit unauthorized commercial operations.',
    original:
      'The Demised Premises shall be utilized exclusively for private residential accommodation and for no other trade or commercial purpose whatsoever.',
    simplified:
      'The rented property may be used for housing or for running small home business activities.',
    context: 'Clause 3.1 (Permitted User Covenant).',
    expertAnnotations:
      'Scope Broadening: Explicit residential restriction weakened, violating municipal zoning bylaws and lease covenants.',
  },
  {
    id: 'case-10-unsupported-addition',
    title: 'Indian Contract Act — Notice Separation vs Hallucinated Non-Compete',
    language: 'en',
    domain: 'employment',
    targetCategory: 'unsupported_addition',
    statutoryReference: 'Indian Contract Act 1872, Section 27 (Agreement in Restraint of Trade Void)',
    description: 'A 24-month post-employment restraint hallucinated into a simple notice resignation clause.',
    original:
      'The Employee may resign by serving two (2) months advance written notice or by paying salary in lieu thereof.',
    simplified:
      'The employee may resign with 2 months written notice, provided they do not work for any competitor across India for 24 months thereafter.',
    context: 'Clause 11.1 (Voluntary Separation by Notice).',
    expertAnnotations:
      'Extraneous Burden: Severe post-employment non-compete restraint inserted without grounding in original clause (void under Sec 27).',
  },
  {
    id: 'case-11-hindi-preserving',
    title: 'आदर्श किराया अधिनियम — किराया भुगतान दायित्व (हिंदी मानक - पूर्ण संरक्षित)',
    language: 'hi',
    domain: 'tenancy',
    statutoryReference: 'आदर्श किराया अधिनियम 2021, अध्याय V, धारा 8(1)',
    description: 'औपचारिक हिंदी विधिक शब्दावली का स्पष्ट, सुगम एवं विधिक रूप से समतुल्य सरलीकरण।',
    original:
      'किरायेदार प्रत्येक अंग्रेजी कैलेंडर माह की सातवीं तारीख को या उससे पूर्व निर्धारित मासिक किराया सीधे भूस्वामी के बैंक खाते में जमा कराने हेतु बाध्य होगा।',
    simplified:
      'किरायेदार हर महीने की 7 तारीख तक तय किया गया किराया सीधे मकान मालिक के बैंक खाते में जमा करेगा।',
    context: 'किराया समझौता धारा 4 (मासिक किराया भुगतान नियम)।',
    expertAnnotations:
      'पूर्ण संरक्षित: विधिक अनिवार्यता (बाध्य होगा -> जमा करेगा), सातवीं तारीख और निर्दिष्ट बैंक खाता अनुबंध अक्षुण्ण हैं।',
  },
  {
    id: 'case-12-hindi-obligation-shift',
    title: 'आदर्श किराया अधिनियम — बिजली-पानी बकाया भुगतान (हिंदी दायित्व विचलन)',
    language: 'hi',
    domain: 'tenancy',
    targetCategory: 'obligation_permission_shift',
    statutoryReference: 'आदर्श किराया अधिनियम 2021, धारा 9.2 एवं भारतीय अनुबंध अधिनियम धारा 37',
    description: 'अनिवार्य निकासी कर्तव्य को ऐच्छिक अनुमति में बदलकर भूस्वामी के अधिकारों को क्षीण किया गया।',
    original:
      'परिसर खाली करते समय किरायेदार सभी बिजली एवं पानी के बकाये का पूर्ण भुगतान अनिवार्य रूप से सुनिश्चित करेगा।',
    simplified:
      'परिसर खाली करते समय किरायेदार बिजली और पानी के बकाये का भुगतान कर सकता है।',
    context: 'धारा 9.2 (परिसर वापसी एवं उपयोगिता बिल निकासी)।',
    expertAnnotations:
      'विधिक विचलन: "अनिवार्य रूप से सुनिश्चित करेगा" को "कर सकता है" में बदलकर दायित्व को कमजोर किया गया।',
  },
];

// Backwards compatibility alias
export const SAMPLE_LEGAL_PAIRS = STATUTORY_BENCHMARK_PAIRS;
