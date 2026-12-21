export const ACCEPTED_EXTENSIONS = ['pdf', 'docx', 'png', 'jpg', 'jpeg']

export const MAX_FILE_SIZE_BYTES = 25 * 1024 * 1024 // 25 MB

export const DOCUMENT_CATEGORIES = [
  'Incident Report',
  'SCADA Log',
  'Inspection Record',
  'Witness Statement',
  'Field Photograph',
  'Maintenance Sheet',
  'Regulatory Filing',
  'Telemetry Export',
]

export const INITIAL_DOCUMENTS = [
  {
    document_id: 'DOC-2026-1041',
    filename: 'substation_4b_scada_trip_log.pdf',
    file_type: 'pdf',
    doc_category: 'SCADA Log',
    case_id: 'CASE-2026-041',
    uploaded_at: '2026-12-21 11:42',
    size_bytes: 4_820_160,
    pages: 18,
    status: 'analyzed',
    extracted_preview:
      'Event Window: 2026-12-10 02:08:14 IST – 02:49:02 IST\n\n[02:11:04] Differential relay R-4B registered phase-B winding temperature spike exceeding 118°C threshold on Transformer T2.\n[02:11:19] Automated cooling pump CP-02 failed to receive failover command from bus controller BC-1.\n[02:14:37] Backup breaker BB-04 tripped manually from control console C-2. Local operator reported visible smoke near oil conservator seal.\n[02:26:50] Substation main isolator locked out after fire suppression pressure dropped below 4.2 bar.',
    entities: [
      { type: 'Equipment', value: 'Transformer T2 / Relay R-4B' },
      { type: 'Equipment', value: 'Cooling Pump CP-02' },
      { type: 'Timestamp', value: '2026-12-10 02:11:04 IST' },
      { type: 'Measurement', value: '118°C winding temperature' },
      { type: 'Measurement', value: '4.2 bar suppression pressure' },
      { type: 'Location', value: 'Substation 4B — Navi Mumbai' },
    ],
    key_findings: [
      'Cooling pump failover command never registered on bus controller BC-1.',
      'Manual breaker trip occurred 3 minutes 33 seconds after initial alarm.',
      'Fire suppression header fell below nominal operating pressure within 15 minutes.',
    ],
  },
  {
    document_id: 'DOC-2026-1039',
    filename: 'witness_statement_shift_supervisor_s4b.docx',
    file_type: 'docx',
    doc_category: 'Witness Statement',
    case_id: 'CASE-2026-041',
    uploaded_at: '2026-12-21 10:15',
    size_bytes: 648_320,
    pages: 6,
    status: 'analyzed',
    extracted_preview:
      'Signed Statement — Shift Supervisor (Control Room B)\nDate Recorded: 2026-12-11\n\n"At approximately 02:25 hours I heard the primary horn sound inside Control Room B. When I walked onto the glass mezzanine, smoke was already drifting across bay T2. We initiated the manual breaker trip immediately and alerted the plant fire team within two minutes. Earlier in the evening, pump CP-02 had been flagged for intermittent vibration during the 21:00 walkthrough."',
    entities: [
      { type: 'Role', value: 'Shift Supervisor — Control Room B' },
      { type: 'Timestamp', value: '2026-12-10 02:25 IST' },
      { type: 'Equipment', value: 'Pump CP-02' },
      { type: 'Location', value: 'Control Room B / Bay T2' },
    ],
    key_findings: [
      'Witness places alarm time 14 minutes later than SCADA relay log (flagged for review).',
      'Confirms prior vibration notice on cooling pump CP-02 during 21:00 shift check.',
    ],
  },
  {
    document_id: 'DOC-2026-1038',
    filename: 'berth_pile_inspection_q4.pdf',
    file_type: 'pdf',
    doc_category: 'Inspection Record',
    case_id: 'CASE-2026-039',
    uploaded_at: '2026-12-21 09:50',
    size_bytes: 12_450_816,
    pages: 34,
    status: 'analyzed',
    extracted_preview:
      'Structural Condition Assessment — Container Berth 3 (Q4)\n\nVisual and ultrasonic thickness surveys were conducted on steel tubular piles P-14 through P-28. Piles P-19 and P-21 exhibited section loss between 18% and 24% within the tidal splash zone. Recommended load derating of gantry crane bay C from 42 MT to 31 MT pending cathodic sleeve retrofit.',
    entities: [
      { type: 'Equipment', value: 'Tubular Piles P-19, P-21' },
      { type: 'Measurement', value: '18%–24% section loss' },
      { type: 'Measurement', value: '42 MT → 31 MT load limit' },
      { type: 'Location', value: 'Port Haldia — Berth 3' },
    ],
    key_findings: [
      'Recommended gantry load derating pending splash-zone retrofit.',
      'Ultrasonic readings show accelerated corrosion on seaward piles.',
    ],
  },
  {
    document_id: 'DOC-2026-1036',
    filename: 'transformer_t2_thermal_scan.png',
    file_type: 'png',
    doc_category: 'Field Photograph',
    case_id: 'CASE-2026-041',
    uploaded_at: '2026-12-21 08:30',
    size_bytes: 3_194_880,
    pages: 1,
    status: 'processing',
    extracted_preview:
      '[Simulated OCR preview pending completion]\nDetected overlay text: "IR-CAM 04 · EMISSIVITY 0.92 · PEAK HOTSPOT 142.6°C · BUSHING B2-L · REF 2026-12-09 23:44"',
    entities: [
      { type: 'Equipment', value: 'Bushing B2-L' },
      { type: 'Measurement', value: '142.6°C hotspot' },
      { type: 'Timestamp', value: '2026-12-09 23:44' },
    ],
    key_findings: [
      'Thermal frame metadata extraction in progress (mock preview).',
    ],
  },
  {
    document_id: 'DOC-2026-1034',
    filename: 'pipeline_pressure_telemetry_dec.pdf',
    file_type: 'pdf',
    doc_category: 'Telemetry Export',
    case_id: 'CASE-2026-034',
    uploaded_at: '2026-12-20 19:22',
    size_bytes: 7_340_032,
    pages: 22,
    status: 'uploaded',
    extracted_preview:
      'File queued in local mock library. Extraction preview will appear once mock processing completes.',
    entities: [
      { type: 'Location', value: 'Jamnagar Corridor — Line 3' },
      { type: 'Document', value: 'Telemetry export (22 pages)' },
    ],
    key_findings: [
      'Awaiting ingestion queue in demo workspace.',
    ],
  },
  {
    document_id: 'DOC-2026-1033',
    filename: 'godavari_sluice_gate_log.docx',
    file_type: 'docx',
    doc_category: 'Maintenance Sheet',
    case_id: 'CASE-2026-036',
    uploaded_at: '2026-12-20 16:08',
    size_bytes: 1_126_400,
    pages: 11,
    status: 'analyzed',
    extracted_preview:
      'Barrage Sluice Operations Log — Sector East\n\nGate S-04 opened to 65% capacity at 18:10 following upstream gauge warning (Level +14.2m). Telemetry link intermittently dropped between 19:40 and 20:15 during heavy squall conditions. Manual depth gauge readings were recorded by field station personnel every 30 minutes.',
    entities: [
      { type: 'Equipment', value: 'Sluice Gate S-04' },
      { type: 'Measurement', value: '65% gate opening' },
      { type: 'Measurement', value: '+14.2m gauge level' },
      { type: 'Timestamp', value: '18:10 – 20:15' },
    ],
    key_findings: [
      '35-minute telemetry gap coincides with peak discharge window.',
      'Manual field gauge log provides continuity during outage.',
    ],
  },
  {
    document_id: 'DOC-2026-1030',
    filename: 'berth_crane_deck_photo_02.jpg',
    file_type: 'jpg',
    doc_category: 'Field Photograph',
    case_id: 'CASE-2026-039',
    uploaded_at: '2026-12-20 14:44',
    size_bytes: 2_614_272,
    pages: 1,
    status: 'analyzed',
    extracted_preview:
      'Visual evidence annotation (mock sample): Shows lateral displacement along concrete coping beam adjacent to bollard B-09 and hairline diagonal spalling extending 1.8m toward rail groove.',
    entities: [
      { type: 'Equipment', value: 'Bollard B-09 / Coping Beam' },
      { type: 'Measurement', value: '1.8m spalling zone' },
      { type: 'Location', value: 'Port Haldia — Berth 3 East' },
    ],
    key_findings: [
      'Visible coping displacement aligns with ultrasonic pile survey area.',
    ],
  },
  {
    document_id: 'DOC-2026-1029',
    filename: 'metro_line7_dewatering_scan.pdf',
    file_type: 'pdf',
    doc_category: 'Incident Report',
    case_id: 'CASE-2026-031',
    uploaded_at: '2026-12-20 11:05',
    size_bytes: 18_874_368,
    pages: 47,
    status: 'failed',
    error_message:
      'Mock ingestion error: scanned page skew exceeded legibility threshold (pages 12–19). Re-upload a clearer copy.',
    extracted_preview:
      'Unable to display extracted text preview. Sample file is marked as Failed to demonstrate error state handling.',
    entities: [],
    key_findings: [
      'Re-upload a higher-contrast scan or native PDF export to retry.',
    ],
  },
  {
    document_id: 'DOC-2026-1025',
    filename: 'district_rainfall_advisory_nov26.docx',
    file_type: 'docx',
    doc_category: 'Regulatory Filing',
    case_id: 'CASE-2026-031',
    uploaded_at: '2026-12-19 17:30',
    size_bytes: 512_000,
    pages: 4,
    status: 'processing',
    extracted_preview:
      '[Simulated extraction in progress]\nRegional Meteorological Bulletin #26-114 — Heavy convective rainfall projected across northern corridor (65–90 mm in 6 hours).',
    entities: [
      { type: 'Measurement', value: '65–90 mm / 6 hr forecast' },
      { type: 'Location', value: 'Bengaluru North Corridor' },
    ],
    key_findings: [
      'Forecast bulletin queued for timeline cross-check (mock preview).',
    ],
  },
  {
    document_id: 'DOC-2026-1021',
    filename: 'freight_axle_temp_report_s12.pdf',
    file_type: 'pdf',
    doc_category: 'Telemetry Export',
    case_id: 'CASE-2026-028',
    uploaded_at: '2026-12-18 15:12',
    size_bytes: 5_402_624,
    pages: 15,
    status: 'analyzed',
    extracted_preview:
      'Hot Box Detector Summary — Wayside Station WS-12\n\nWagon 18 (Rear Bogie, Left Bearing) recorded peak temperature of 96°C at 04:12, rising from 58°C baseline recorded at WS-10 (18 km upstream). Alert escalated automatically to section control.',
    entities: [
      { type: 'Equipment', value: 'Wagon 18 — Left Bearing' },
      { type: 'Measurement', value: '96°C peak (58°C baseline)' },
      { type: 'Location', value: 'Wayside Station WS-12' },
    ],
    key_findings: [
      'Bearing temperature increased +38°C over an 18 km segment.',
      'Case marked resolved after corrective inspection audit.',
    ],
  },
]
