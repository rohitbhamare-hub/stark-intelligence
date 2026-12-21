export const INCIDENT_TYPES = [
  { value: 'infrastructure_failure', label: 'Infrastructure Failure' },
  { value: 'industrial_accident', label: 'Industrial Accident' },
  { value: 'flood', label: 'Flood & Hydrology' },
  { value: 'structural_failure', label: 'Structural Failure' },
  { value: 'transport_incident', label: 'Transport Incident' },
  { value: 'other', label: 'Other Incident' },
]

export const INITIAL_INVESTIGATIONS = [
  {
    case_id: 'CASE-2026-041',
    title: 'Substation 4B Transformer Fire',
    description:
      'Root-cause review of transformer rupture, relay trip lag, and emergency isolation records.',
    incident_type: 'infrastructure_failure',
    location: 'Navi Mumbai, MH',
    status: 'critical',
    document_count: 42,
    claims_count: 318,
    contradictions_count: 9,
    progress: 78,
    updated_at: '14m ago',
    created_at: '2026-12-10T08:15:00Z',
    lead: 'R. Deshmukh',
  },
  {
    case_id: 'CASE-2026-039',
    title: 'Port Haldia Container Berth Collapse',
    description:
      'Cross-referencing piling inspection logs, tide telemetry, and contractor load certifications.',
    incident_type: 'structural_failure',
    location: 'Haldia, WB',
    status: 'active',
    document_count: 68,
    claims_count: 492,
    contradictions_count: 14,
    progress: 64,
    updated_at: '1h ago',
    created_at: '2026-12-06T11:30:00Z',
    lead: 'A. Sengupta',
  },
  {
    case_id: 'CASE-2026-036',
    title: 'Godavari Basin Levee Breach',
    description:
      'Timeline synthesis of rainfall advisories, sluice gate logs, and district dispatch transcripts.',
    incident_type: 'flood',
    location: 'Rajahmundry, AP',
    status: 'in_review',
    document_count: 54,
    claims_count: 381,
    contradictions_count: 7,
    progress: 89,
    updated_at: '3h ago',
    created_at: '2026-12-02T06:45:00Z',
    lead: 'S. Reddy',
  },
  {
    case_id: 'CASE-2026-034',
    title: 'Apex Petrochem Pipeline Pressure Drop',
    description:
      'Analysis of SCADA telemetry exports, valve maintenance sheets, and operator shift notes.',
    incident_type: 'industrial_accident',
    location: 'Jamnagar, GJ',
    status: 'active',
    document_count: 37,
    claims_count: 264,
    contradictions_count: 6,
    progress: 52,
    updated_at: '5h ago',
    created_at: '2026-11-28T14:20:00Z',
    lead: 'K. Nair',
  },
  {
    case_id: 'CASE-2026-031',
    title: 'Metro Line 7 Tunnel Water Ingress',
    description:
      'Review of geotechnical bore reports, dewatering pump logs, and incident witness statements.',
    incident_type: 'infrastructure_failure',
    location: 'Bengaluru, KA',
    status: 'open',
    document_count: 29,
    claims_count: 196,
    contradictions_count: 4,
    progress: 31,
    updated_at: '1d ago',
    created_at: '2026-11-24T09:00:00Z',
    lead: 'M. Iyer',
  },
  {
    case_id: 'CASE-2026-028',
    title: 'Coastal Freight Derailment — Sector 12',
    description:
      'Verified axle temperature logs, track geometry scans, and signaling handover sheets.',
    incident_type: 'transport_incident',
    location: 'Visakhapatnam, AP',
    status: 'resolved',
    document_count: 54,
    claims_count: 412,
    contradictions_count: 2,
    progress: 100,
    updated_at: '2d ago',
    created_at: '2026-11-15T07:10:00Z',
    lead: 'P. Kulkarni',
  },
]

export const BASE_DOCUMENT_COUNTS = {
  uploaded: 28,
  processing: 16,
  analyzed: 231,
  failed: 9,
}

export const INITIAL_ACTIVITY = [
  {
    id: 'act-1',
    type: 'contradiction_detected',
    title: 'Timestamp discrepancy flagged',
    description:
      'Relay trip time differs by 14 minutes between SCADA log and field witness statement.',
    case_id: 'CASE-2026-041',
    timestamp: '14m ago',
  },
  {
    id: 'act-2',
    type: 'extraction_completed',
    title: 'AI extraction completed',
    description:
      '47 structured claims indexed from berth_pile_inspection_q4.pdf (34 pages).',
    case_id: 'CASE-2026-039',
    timestamp: '48m ago',
  },
  {
    id: 'act-3',
    type: 'document_uploaded',
    title: 'Batch evidence uploaded',
    description:
      '6 scanned shift logs queued for OCR ingestion and claim verification.',
    case_id: 'CASE-2026-034',
    timestamp: '2h ago',
  },
  {
    id: 'act-4',
    type: 'investigation_updated',
    title: 'Case moved to review',
    description:
      'Timeline verification reached 89% completion; awaiting lead analyst sign-off.',
    case_id: 'CASE-2026-036',
    timestamp: '3h ago',
  },
  {
    id: 'act-5',
    type: 'document_uploaded',
    title: 'Hydrology bulletin added',
    description:
      'district_rainfall_advisory_nov26.docx linked to tunnel ingress docket.',
    case_id: 'CASE-2026-031',
    timestamp: '6h ago',
  },
]

export const INITIAL_NOTIFICATIONS = [
  {
    id: 'notif-1',
    title: 'Critical contradiction in CASE-2026-041',
    detail: '2 conflicting thermal-camera timestamps require analyst review.',
    time: '14m ago',
    unread: true,
  },
  {
    id: 'notif-2',
    title: 'OCR completed for 3 scanned PDFs',
    detail: 'Port Haldia berth records are ready for cross-referencing.',
    time: '1h ago',
    unread: true,
  },
  {
    id: 'notif-3',
    title: 'Weekly digest ready',
    detail: '6 active dockets · 42 total contradictions tracked across cases.',
    time: '4h ago',
    unread: false,
  },
]
