export const SUGGESTED_QUESTIONS = [
  'What caused the incident?',
  'Which documents mention delayed emergency response?',
  'Identify conflicting statements about the incident.',
  'Summarize the key findings across the evidence.',
  'What events happened in chronological order?',
]

export const CONTRADICTION_SEVERITIES = [
  { value: 'all', label: 'All Severities' },
  { value: 'critical', label: 'Critical' },
  { value: 'high', label: 'High' },
  { value: 'medium', label: 'Medium' },
  { value: 'low', label: 'Low' },
]

export const INITIAL_CONTRADICTIONS = [
  {
    contradiction_id: 'CTR-2026-001',
    case_id: 'CASE-2026-041',
    title: 'Primary alarm timestamp discrepancy (14-minute gap)',
    conflict_type: 'Timestamp',
    severity: 'critical',
    review_status: 'unreviewed',
    conflicting_values: ['02:11:04 IST', '02:25 IST'],
    claim_a: {
      text: 'Differential relay R-4B registered the phase-B winding temperature spike exceeding 118°C and raised the initial alarm at 02:11:04 IST.',
      document_id: 'DOC-2026-1041',
      page: 4,
      excerpt:
        '[02:11:04] Differential relay R-4B registered phase-B winding temperature spike exceeding 118°C threshold on Transformer T2.',
    },
    claim_b: {
      text: 'Shift supervisor stated the primary Control Room B horn sounded at approximately 02:25 hours, right before visible smoke entered bay T2.',
      document_id: 'DOC-2026-1039',
      page: 2,
      excerpt:
        'At approximately 02:25 hours I heard the primary horn sound inside Control Room B. When I walked onto the glass mezzanine, smoke was already drifting across bay T2.',
    },
    explanation:
      'A 14-minute gap separates the automated relay alarm timestamp from the human-reported horn activation. This may indicate an annunciator fault, unsynchronized SCADA clock, or delayed operator recall affecting emergency response sequencing.',
  },
  {
    contradiction_id: 'CTR-2026-002',
    case_id: 'CASE-2026-041',
    title: 'Peak winding vs. pre-incident bushing hotspot temperature',
    conflict_type: 'Measurement',
    severity: 'high',
    review_status: 'unreviewed',
    conflicting_values: ['118°C (02:11 IST)', '142.6°C (23:44 prior night)'],
    claim_a: {
      text: 'SCADA telemetry indicates winding temperatures crossed the 118°C alarm threshold only at 02:11:04 IST during the acute event.',
      document_id: 'DOC-2026-1041',
      page: 4,
      excerpt:
        'Phase-B winding temperature spike exceeding 118°C threshold on Transformer T2 registered at 02:11:04.',
    },
    claim_b: {
      text: 'Infrared thermal scan captured two hours earlier shows bushing B2-L already peaking at 142.6°C with emissivity 0.92.',
      document_id: 'DOC-2026-1036',
      page: 1,
      excerpt:
        'IR-CAM 04 · EMISSIVITY 0.92 · PEAK HOTSPOT 142.6°C · BUSHING B2-L · REF 2026-12-09 23:44',
    },
    explanation:
      'A thermal hotspot 24.6°C above the relay alarm limit appears over two hours before SCADA recorded a threshold crossing, suggesting the hotspot developed outside monitored winding probe placement or prior alarms were suppressed.',
  },
  {
    contradiction_id: 'CTR-2026-003',
    case_id: 'CASE-2026-041',
    title: 'Cooling pump CP-02 operational readiness statement',
    conflict_type: 'Statement',
    severity: 'high',
    review_status: 'unreviewed',
    conflicting_values: ['Automated failover expected', 'Flagged for vibration at 21:00'],
    claim_a: {
      text: 'SCADA sequence expected cooling pump CP-02 to receive an automated failover command from bus controller BC-1 when T2 escalated.',
      document_id: 'DOC-2026-1041',
      page: 6,
      excerpt:
        '[02:11:19] Automated cooling pump CP-02 failed to receive failover command from bus controller BC-1.',
    },
    claim_b: {
      text: 'Shift supervisor noted pump CP-02 had already been flagged for intermittent vibration during the 21:00 walkthrough prior to the fire.',
      document_id: 'DOC-2026-1039',
      page: 3,
      excerpt:
        'Earlier in the evening, pump CP-02 had been flagged for intermittent vibration during the 21:00 walkthrough.',
    },
    explanation:
      'It is unclear whether CP-02 was still wired into automatic standby after being flagged for vibration. Maintenance isolation without an updated SCADA failover rule could explain why failover failed silently.',
  },
  {
    contradiction_id: 'CTR-2026-004',
    case_id: 'CASE-2026-039',
    title: 'Crane bay load rating vs. ultrasonic pile derating guidance',
    conflict_type: 'Measurement',
    severity: 'critical',
    review_status: 'unreviewed',
    conflicting_values: ['42 MT nominal capacity', '31 MT derated recommendation'],
    claim_a: {
      text: 'Q4 ultrasonic inspection recommended immediately derating gantry crane bay C from 42 MT to 31 MT due to 18%–24% tidal-zone pile section loss.',
      document_id: 'DOC-2026-1038',
      page: 19,
      excerpt:
        'Recommended load derating of gantry crane bay C from 42 MT to 31 MT pending cathodic sleeve retrofit.',
    },
    claim_b: {
      text: 'Post-incident field photograph notes active displacement near bollard B-09 directly along the rail groove serving the un-retrofitted 42 MT bay.',
      document_id: 'DOC-2026-1030',
      page: 1,
      excerpt:
        'Shows lateral displacement along concrete coping beam adjacent to bollard B-09 and hairline diagonal spalling extending 1.8m toward rail groove.',
    },
    explanation:
      'Visual damage along the gantry rail groove coincides with the exact bay recommended for a 26% load reduction, requiring verification of whether the 31 MT limit was ever enforced in dispatch logs.',
  },
  {
    contradiction_id: 'CTR-2026-005',
    case_id: 'CASE-2026-036',
    title: 'Sluice gate telemetry outage window vs. manual recording claims',
    conflict_type: 'Timestamp',
    severity: 'medium',
    review_status: 'reviewed',
    conflicting_values: ['35-min outage (19:40–20:15)', '30-min manual intervals'],
    claim_a: {
      text: 'Barrage telemetry link intermittently dropped between 19:40 and 20:15 during heavy squall conditions.',
      document_id: 'DOC-2026-1033',
      page: 5,
      excerpt:
        'Telemetry link intermittently dropped between 19:40 and 20:15 during heavy squall conditions.',
    },
    claim_b: {
      text: 'Same operations sheet asserts continuous 30-minute manual depth gauge coverage bridged the outage without loss of peak visibility.',
      document_id: 'DOC-2026-1033',
      page: 7,
      excerpt:
        'Manual depth gauge readings were recorded by field station personnel every 30 minutes.',
    },
    explanation:
      'A 30-minute manual cadence during a 35-minute telemetry drop could miss rapid crest spikes occurring between 19:45 and 20:10; analysts reviewed and noted secondary gauge corroboration is required.',
  },
  {
    contradiction_id: 'CTR-2026-006',
    case_id: 'CASE-2026-031',
    title: 'Conflicting readiness of tunnel dewatering scan evidence',
    conflict_type: 'Statement',
    severity: 'medium',
    review_status: 'unreviewed',
    conflicting_values: ['47-page scan illegible (pp. 12–19)', 'Weather bulletin in progress'],
    claim_a: {
      text: 'Dewatering incident report scan failed ingestion due to severe page skew across pages 12–19, leaving pump shutdown intervals unverified.',
      document_id: 'DOC-2026-1029',
      page: 12,
      excerpt:
        'Scanned page skew exceeded legibility threshold (pages 12–19). Re-upload a clearer copy.',
    },
    claim_b: {
      text: 'Meteorological bulletin projected 65–90 mm of convective rain in 6 hours over the northern corridor during the same operational window.',
      document_id: 'DOC-2026-1025',
      page: 2,
      excerpt:
        'Heavy convective rainfall projected across northern corridor (65–90 mm in 6 hours).',
    },
    explanation:
      'While not a direct factual contradiction, the missing dewatering pump log pages prevent confirming whether tunnel pumps operated at full capacity when the forecasted rainfall arrived.',
  },
  {
    contradiction_id: 'CTR-2026-007',
    case_id: 'CASE-2026-028',
    title: 'Axle bearing baseline temperature drift confirmation',
    conflict_type: 'Measurement',
    severity: 'low',
    review_status: 'reviewed',
    conflicting_values: ['58°C at WS-10', '96°C at WS-12 (+38°C rise)'],
    claim_a: {
      text: 'Upstream detector WS-10 logged Wagon 18 left bearing within normal operating envelope at 58°C.',
      document_id: 'DOC-2026-1021',
      page: 3,
      excerpt:
        '58°C baseline recorded at WS-10 (18 km upstream).',
    },
    claim_b: {
      text: 'Downstream detector WS-12 recorded a critical 96°C reading 18 km later, triggering automatic escalation.',
      document_id: 'DOC-2026-1021',
      page: 9,
      excerpt:
        'Wagon 18 (Rear Bogie, Left Bearing) recorded peak temperature of 96°C at 04:12.',
    },
    explanation:
      'Marked reviewed: temperature delta reflects rapid progressive bearing seizure rather than a sensor calibration error, confirmed by the resolved inspection audit.',
  },
  {
    contradiction_id: 'CTR-2026-008',
    case_id: 'CASE-2026-041',
    title: 'Manual breaker trip response interval mismatch',
    conflict_type: 'Timestamp',
    severity: 'high',
    review_status: 'unreviewed',
    conflicting_values: ['3m 33s delay (SCADA)', 'Immediate trip (witness)'],
    claim_a: {
      text: 'SCADA shows backup breaker BB-04 was tripped manually at 02:14:37 IST — 3 minutes and 33 seconds after the 02:11:04 relay alert.',
      document_id: 'DOC-2026-1041',
      page: 7,
      excerpt:
        '[02:14:37] Backup breaker BB-04 tripped manually from control console C-2.',
    },
    claim_b: {
      text: 'Shift supervisor describes tripping the breaker immediately upon hearing the Control Room B alarm horn and alerting fire services within two minutes.',
      document_id: 'DOC-2026-1039',
      page: 2,
      excerpt:
        'We initiated the manual breaker trip immediately and alerted the plant fire team within two minutes.',
    },
    explanation:
      'Automated logs show over 3.5 minutes between initial relay detection and breaker isolation, challenging the characterization of an immediate manual trip and requiring control-room voice recorder review.',
  },
]

export const EVENT_CATEGORIES = [
  { value: 'all', label: 'All Categories' },
  { value: 'inspection', label: 'Inspection' },
  { value: 'weather', label: 'Weather / Advisory' },
  { value: 'telemetry', label: 'Telemetry' },
  { value: 'alert', label: 'Alert / Alarm' },
  { value: 'failure', label: 'Failure' },
  { value: 'response', label: 'Response Action' },
]

export const TIMELINE_EVENTS = [
  {
    id: 'EVT-001',
    case_id: 'CASE-2026-028',
    datetime_iso: '2026-11-15T03:54:00Z',
    display_date: 'Nov 15, 2026',
    display_time: '03:54 IST',
    title: 'Baseline bearing reading at WS-10',
    description:
      'Wagon 18 left bearing recorded a nominal 58°C baseline passing wayside detector WS-10.',
    category: 'telemetry',
    document_id: 'DOC-2026-1021',
    page: 3,
    confidence: 96,
    importance: 'normal',
  },
  {
    id: 'EVT-002',
    case_id: 'CASE-2026-028',
    datetime_iso: '2026-11-15T04:12:00Z',
    display_date: 'Nov 15, 2026',
    display_time: '04:12 IST',
    title: 'Hot box detector alert triggered (96°C)',
    description:
      'Bearing temperature climbed +38°C over 18 km, escalating automatically to section control.',
    category: 'alert',
    document_id: 'DOC-2026-1021',
    page: 9,
    confidence: 98,
    importance: 'key',
    conflict_id: 'CTR-2026-007',
  },
  {
    id: 'EVT-003',
    case_id: 'CASE-2026-031',
    datetime_iso: '2026-11-26T12:00:00Z',
    display_date: 'Nov 26, 2026',
    display_time: '12:00 IST',
    title: 'Heavy convective rainfall advisory issued',
    description:
      'Regional bulletin forecasted 65–90 mm of rainfall over 6 hours across the northern Bengaluru corridor.',
    category: 'weather',
    document_id: 'DOC-2026-1025',
    page: 2,
    confidence: 88,
    importance: 'normal',
  },
  {
    id: 'EVT-004',
    case_id: 'CASE-2026-036',
    datetime_iso: '2026-12-02T18:10:00Z',
    display_date: 'Dec 02, 2026',
    display_time: '18:10 IST',
    title: 'Sluice gate S-04 opened to 65%',
    description:
      'Gate opened following upstream gauge warning (+14.2m level) in barrage Sector East.',
    category: 'response',
    document_id: 'DOC-2026-1033',
    page: 3,
    confidence: 93,
    importance: 'key',
  },
  {
    id: 'EVT-005',
    case_id: 'CASE-2026-036',
    datetime_iso: '2026-12-02T19:40:00Z',
    display_date: 'Dec 02, 2026',
    display_time: '19:40 IST',
    title: 'Barrage telemetry link interrupted',
    description:
      'Automated gauge reporting dropped for 35 minutes during peak squall conditions (until 20:15 IST).',
    category: 'failure',
    document_id: 'DOC-2026-1033',
    page: 5,
    confidence: 91,
    importance: 'critical',
    conflict_id: 'CTR-2026-005',
  },
  {
    id: 'EVT-006',
    case_id: 'CASE-2026-039',
    datetime_iso: '2026-12-05T10:30:00Z',
    display_date: 'Dec 05, 2026',
    display_time: '10:30 IST',
    title: 'Ultrasonic survey flags tidal-zone pile loss',
    description:
      'Piles P-19 and P-21 showed 18%–24% section loss; Q4 report advised derating gantry bay C to 31 MT.',
    category: 'inspection',
    document_id: 'DOC-2026-1038',
    page: 19,
    confidence: 94,
    importance: 'key',
    conflict_id: 'CTR-2026-004',
  },
  {
    id: 'EVT-007',
    case_id: 'CASE-2026-039',
    datetime_iso: '2026-12-06T14:20:00Z',
    display_date: 'Dec 06, 2026',
    display_time: '14:20 IST',
    title: 'Coping beam displacement documented',
    description:
      'Field photo logged lateral shift near bollard B-09 with 1.8m diagonal spalling toward the rail groove.',
    category: 'failure',
    document_id: 'DOC-2026-1030',
    page: 1,
    confidence: 89,
    importance: 'critical',
  },
  {
    id: 'EVT-008',
    case_id: 'CASE-2026-041',
    datetime_iso: '2026-12-09T21:00:00Z',
    display_date: 'Dec 09, 2026',
    display_time: '21:00 IST',
    title: 'Vibration flagged on cooling pump CP-02',
    description:
      'Routine evening walkthrough noted intermittent vibration on Transformer T2 cooling pump CP-02.',
    category: 'inspection',
    document_id: 'DOC-2026-1039',
    page: 3,
    confidence: 84,
    importance: 'normal',
    conflict_id: 'CTR-2026-003',
  },
  {
    id: 'EVT-009',
    case_id: 'CASE-2026-041',
    datetime_iso: '2026-12-09T23:44:00Z',
    display_date: 'Dec 09, 2026',
    display_time: '23:44 IST',
    title: 'Thermal scan detects 142.6°C hotspot',
    description:
      'Infrared frame IR-CAM 04 captured elevated temperature on bushing B2-L over two hours before the trip.',
    category: 'telemetry',
    document_id: 'DOC-2026-1036',
    page: 1,
    confidence: 79,
    importance: 'critical',
    conflict_id: 'CTR-2026-002',
  },
  {
    id: 'EVT-010',
    case_id: 'CASE-2026-041',
    datetime_iso: '2026-12-10T02:11:04Z',
    display_date: 'Dec 10, 2026',
    display_time: '02:11 IST',
    title: 'Differential relay R-4B alarm triggered',
    description:
      'Phase-B winding temperature exceeded 118°C; automated failover command to pump CP-02 failed 15s later.',
    category: 'alert',
    document_id: 'DOC-2026-1041',
    page: 4,
    confidence: 99,
    importance: 'critical',
    conflict_id: 'CTR-2026-001',
  },
  {
    id: 'EVT-011',
    case_id: 'CASE-2026-041',
    datetime_iso: '2026-12-10T02:14:37Z',
    display_date: 'Dec 10, 2026',
    display_time: '02:14 IST',
    title: 'Manual backup breaker BB-04 trip',
    description:
      'Control console C-2 executed manual trip 3m 33s after initial relay alarm; smoke noted near oil seal.',
    category: 'response',
    document_id: 'DOC-2026-1041',
    page: 7,
    confidence: 97,
    importance: 'key',
    conflict_id: 'CTR-2026-008',
  },
  {
    id: 'EVT-012',
    case_id: 'CASE-2026-041',
    datetime_iso: '2026-12-10T02:26:50Z',
    display_date: 'Dec 10, 2026',
    display_time: '02:26 IST',
    title: 'Suppression pressure drop & isolator lockout',
    description:
      'Main isolator locked out after fire suppression header pressure fell below the 4.2 bar threshold.',
    category: 'failure',
    document_id: 'DOC-2026-1041',
    page: 11,
    confidence: 95,
    importance: 'critical',
  },
]

export const CLAIM_CATEGORIES = [
  { value: 'all', label: 'All Categories' },
  { value: 'causal', label: 'Causal' },
  { value: 'timeline', label: 'Timeline' },
  { value: 'measurement', label: 'Measurement' },
  { value: 'maintenance', label: 'Maintenance' },
  { value: 'observation', label: 'Observation' },
]

export const EXTRACTED_CLAIMS = [
  {
    claim_id: 'CLM-2026-011',
    case_id: 'CASE-2026-041',
    document_id: 'DOC-2026-1041',
    page: 4,
    category: 'causal',
    entity: 'Transformer T2 / Pump CP-02',
    statement:
      'Automated cooling pump CP-02 did not receive the failover command from bus controller BC-1 after winding temperature crossed 118°C.',
    confidence: 96,
  },
  {
    claim_id: 'CLM-2026-012',
    case_id: 'CASE-2026-041',
    document_id: 'DOC-2026-1039',
    page: 2,
    category: 'timeline',
    entity: 'Shift Supervisor (Control Room B)',
    statement:
      'Primary Control Room B horn was reportedly heard at approximately 02:25 IST, followed by manual breaker trip and fire-team alert.',
    confidence: 82,
  },
  {
    claim_id: 'CLM-2026-013',
    case_id: 'CASE-2026-041',
    document_id: 'DOC-2026-1036',
    page: 1,
    category: 'measurement',
    entity: 'Bushing B2-L (IR-CAM 04)',
    statement:
      'Pre-incident thermal scan captured a 142.6°C hotspot on bushing B2-L at 23:44 IST the prior night.',
    confidence: 78,
  },
  {
    claim_id: 'CLM-2026-014',
    case_id: 'CASE-2026-041',
    document_id: 'DOC-2026-1039',
    page: 3,
    category: 'maintenance',
    entity: 'Cooling Pump CP-02',
    statement:
      'Pump CP-02 exhibited intermittent vibration during the 21:00 walkthrough several hours before transformer escalation.',
    confidence: 86,
  },
  {
    claim_id: 'CLM-2026-015',
    case_id: 'CASE-2026-041',
    document_id: 'DOC-2026-1041',
    page: 11,
    category: 'measurement',
    entity: 'Fire Suppression Header',
    statement:
      'Suppression header pressure dropped below 4.2 bar prior to main isolator lockout at 02:26:50 IST.',
    confidence: 95,
  },
  {
    claim_id: 'CLM-2026-016',
    case_id: 'CASE-2026-039',
    document_id: 'DOC-2026-1038',
    page: 19,
    category: 'maintenance',
    entity: 'Tubular Piles P-19 & P-21',
    statement:
      'Q4 survey recorded 18%–24% splash-zone section loss and recommended lowering crane bay C load limit from 42 MT to 31 MT.',
    confidence: 94,
  },
  {
    claim_id: 'CLM-2026-017',
    case_id: 'CASE-2026-039',
    document_id: 'DOC-2026-1030',
    page: 1,
    category: 'observation',
    entity: 'Bollard B-09 / Coping Beam',
    statement:
      'Field photo confirms lateral displacement along concrete coping beam with 1.8m diagonal spalling toward the gantry rail groove.',
    confidence: 89,
  },
  {
    claim_id: 'CLM-2026-018',
    case_id: 'CASE-2026-036',
    document_id: 'DOC-2026-1033',
    page: 5,
    category: 'timeline',
    entity: 'Sluice Gate S-04 Telemetry',
    statement:
      'Telemetry intermittently dropped between 19:40 and 20:15 IST after gate S-04 opened to 65% capacity.',
    confidence: 91,
  },
  {
    claim_id: 'CLM-2026-019',
    case_id: 'CASE-2026-031',
    document_id: 'DOC-2026-1025',
    page: 2,
    category: 'observation',
    entity: 'Bengaluru North Corridor',
    statement:
      'Meteorological bulletin projected 65–90 mm convective rainfall inside a 6-hour storm window.',
    confidence: 87,
  },
  {
    claim_id: 'CLM-2026-020',
    case_id: 'CASE-2026-028',
    document_id: 'DOC-2026-1021',
    page: 9,
    category: 'causal',
    entity: 'Wagon 18 — Left Bearing',
    statement:
      'Left rear bearing temperature surged +38°C over 18 km (from 58°C to 96°C), triggering automated hot box escalation.',
    confidence: 97,
  },
]

// Keyed by document_id so summaries reuse existing mockDocumentsData records without duplication.
export const DOCUMENT_SUMMARY_NOTES = {
  'DOC-2026-1041':
    'Automated SCADA sequence detailing the Substation 4B relay trip, missed CP-02 cooling failover, manual breaker isolation at 02:14:37, and suppression pressure loss.',
  'DOC-2026-1039':
    'Signed narrative from the Control Room B shift supervisor noting prior pump vibration at 21:00 and reporting alarm activation at 02:25 IST.',
  'DOC-2026-1038':
    'Comprehensive Q4 ultrasonic pile survey showing splash-zone corrosion on P-19/P-21 and recommending crane bay derating to 31 MT.',
  'DOC-2026-1036':
    'Pre-incident infrared scan capturing a 142.6°C hotspot on bushing B2-L more than two hours prior to the SCADA alarm.',
  'DOC-2026-1033':
    'Barrage sluice operations record tracking S-04 gate adjustment at +14.2m gauge level alongside a 35-minute squall-induced telemetry gap.',
  'DOC-2026-1030':
    'Visual site documentation capturing coping beam displacement and 1.8m spalling adjacent to bollard B-09.',
  'DOC-2026-1025':
    'Regional storm bulletin forecasting 65–90 mm rainfall across the northern metro corridor during the tunnel ingress window.',
  'DOC-2026-1021':
    'Wayside detector telemetry comparing normal WS-10 baseline (58°C) with critical WS-12 peak (96°C) on Wagon 18.',
}
