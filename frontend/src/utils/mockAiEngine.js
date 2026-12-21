// Local frontend-only mock response engine.
// Never performs live AI inference, RAG retrieval, or network requests.

function buildCitations(documentIds, pageMap, documents) {
  const docLookup = new Map(documents.map((doc) => [doc.document_id, doc]))

  return documentIds
    .map((id) => {
      const doc = docLookup.get(id)
      if (!doc) return null
      const meta = pageMap[id] || { page: 1, excerpt: doc.extracted_preview }
      const snippet =
        meta.excerpt.length > 180
          ? `${meta.excerpt.slice(0, 177).trim()}...`
          : meta.excerpt

      return {
        document_id: doc.document_id,
        filename: doc.filename,
        page: meta.page,
        excerpt: snippet,
      }
    })
    .filter(Boolean)
}

export function generateMockAiResponse({
  question,
  caseId,
  investigations,
  documents,
  contradictions,
  claims,
  timelineEvents,
}) {
  const normalized = question.trim().toLowerCase()
  const activeCase = caseId
    ? investigations.find((item) => item.case_id === caseId)
    : null

  const scopedDocs = caseId
    ? documents.filter((doc) => doc.case_id === caseId)
    : documents
  const scopedContradictions = caseId
    ? contradictions.filter((item) => item.case_id === caseId)
    : contradictions
  const scopedClaims = caseId
    ? claims.filter((item) => item.case_id === caseId)
    : claims
  const scopedEvents = (
    caseId
      ? timelineEvents.filter((event) => event.case_id === caseId)
      : timelineEvents
  )
    .slice()
    .sort((a, b) => a.datetime_iso.localeCompare(b.datetime_iso))

  const scopeLabel = activeCase
    ? `${activeCase.case_id} (${activeCase.title})`
    : 'all active sample investigations'

  // Intent 1: Root cause
  if (
    normalized.includes('cause') ||
    normalized.includes('why did') ||
    normalized.includes('root')
  ) {
    const primaryDocs =
      caseId === 'CASE-2026-039'
        ? ['DOC-2026-1038', 'DOC-2026-1030']
        : caseId === 'CASE-2026-028'
          ? ['DOC-2026-1021']
          : ['DOC-2026-1041', 'DOC-2026-1036', 'DOC-2026-1039']

    const points =
      caseId === 'CASE-2026-039'
        ? [
            'Splash-zone corrosion produced 18%–24% section loss on tubular piles P-19 and P-21.',
            'Q4 inspection recommended derating gantry crane bay C from 42 MT to 31 MT pending retrofit.',
            'Post-incident imagery confirms lateral coping beam shift along the adjacent rail groove.',
          ]
        : caseId === 'CASE-2026-028'
          ? [
              'Wagon 18 left bearing rose +38°C across 18 km (58°C at WS-10 to 96°C at WS-12).',
              'Thermal progression indicates mechanical bearing seizure rather than sudden impact.',
            ]
          : [
              'Cooling pump CP-02 failed to receive the automated failover command from bus controller BC-1 after winding temperature crossed 118°C.',
              'A pre-incident thermal scan recorded a 142.6°C hotspot on bushing B2-L more than two hours earlier, suggesting developing thermal stress.',
              'The shift supervisor had separately flagged pump CP-02 for intermittent vibration during the 21:00 walkthrough.',
            ]

    return {
      summary: `Based on sample mock evidence in ${scopeLabel}, no single defect acts alone — the records point to a compound equipment and control failure:`,
      bullets: points,
      citations: buildCitations(
        primaryDocs,
        {
          'DOC-2026-1041': {
            page: 4,
            excerpt:
              'Automated cooling pump CP-02 failed to receive failover command from bus controller BC-1 after Transformer T2 crossed 118°C.',
          },
          'DOC-2026-1036': {
            page: 1,
            excerpt:
              'IR-CAM 04 · EMISSIVITY 0.92 · PEAK HOTSPOT 142.6°C · BUSHING B2-L · REF 2026-12-09 23:44',
          },
          'DOC-2026-1039': {
            page: 3,
            excerpt:
              'Pump CP-02 had been flagged for intermittent vibration during the 21:00 walkthrough.',
          },
          'DOC-2026-1038': {
            page: 19,
            excerpt:
              'Piles P-19 and P-21 exhibited 18%–24% section loss; recommended load derating from 42 MT to 31 MT.',
          },
          'DOC-2026-1030': {
            page: 1,
            excerpt:
              'Lateral displacement along concrete coping beam adjacent to bollard B-09 with 1.8m diagonal spalling.',
          },
          'DOC-2026-1021': {
            page: 9,
            excerpt:
              'Wagon 18 left bearing recorded peak 96°C at 04:12, rising from 58°C baseline at WS-10.',
          },
        },
        documents,
      ),
    }
  }

  // Intent 2: Delayed emergency response
  if (
    normalized.includes('delay') ||
    normalized.includes('response') ||
    normalized.includes('emergency') ||
    normalized.includes('slow')
  ) {
    return {
      summary: `Sample analysis for ${scopeLabel} highlights two records directly relevant to emergency response timing:`,
      bullets: [
        'SCADA logs record manual backup breaker BB-04 tripping at 02:14:37 IST — 3 minutes and 33 seconds after the 02:11:04 relay alert.',
        'The shift supervisor statement recalls hearing the horn at 02:25 IST and states the breaker was tripped immediately, creating a 14-minute discrepancy with automated logs.',
        'Fire suppression header pressure fell below 4.2 bar by 02:26:50 IST, triggering main isolator lockout.',
      ],
      citations: buildCitations(
        ['DOC-2026-1041', 'DOC-2026-1039'],
        {
          'DOC-2026-1041': {
            page: 7,
            excerpt:
              '[02:14:37] Backup breaker BB-04 tripped manually from control console C-2. Local operator reported visible smoke.',
          },
          'DOC-2026-1039': {
            page: 2,
            excerpt:
              'At approximately 02:25 hours I heard the primary horn sound... We initiated the manual breaker trip immediately.',
          },
        },
        documents,
      ),
    }
  }

  // Intent 3: Conflicting statements / contradictions
  if (
    normalized.includes('conflict') ||
    normalized.includes('contradict') ||
    normalized.includes('discrepanc') ||
    normalized.includes('inconsisten')
  ) {
    const highlighted = scopedContradictions.slice(0, 3)
    const citationIds = Array.from(
      new Set(
        highlighted.flatMap((item) => [
          item.claim_a.document_id,
          item.claim_b.document_id,
        ]),
      ),
    ).slice(0, 3)

    const pageMap = {}
    highlighted.forEach((item) => {
      pageMap[item.claim_a.document_id] = {
        page: item.claim_a.page,
        excerpt: item.claim_a.excerpt,
      }
      pageMap[item.claim_b.document_id] = {
        page: item.claim_b.page,
        excerpt: item.claim_b.excerpt,
      }
    })

    return {
      summary: `Found ${scopedContradictions.length} mock contradiction ${
        scopedContradictions.length === 1 ? 'record' : 'records'
      } in ${scopeLabel}. Top flagged discrepancies:`,
      bullets:
        highlighted.length > 0
          ? highlighted.map(
              (item) =>
                `[${item.severity.toUpperCase()}] ${item.title}: ${item.conflicting_values.join(' vs. ')}.`,
            )
          : ['No conflicting sample records are currently linked to this case.'],
      citations: buildCitations(citationIds, pageMap, documents),
    }
  }

  // Intent 4: Chronological timeline
  if (
    normalized.includes('chronolog') ||
    normalized.includes('timeline') ||
    normalized.includes('sequence') ||
    normalized.includes('order') ||
    normalized.includes('when')
  ) {
    const previewEvents = scopedEvents.slice(0, 5)
    const pageMap = {}
    previewEvents.forEach((event) => {
      if (!pageMap[event.document_id]) {
        pageMap[event.document_id] = {
          page: event.page,
          excerpt: event.description,
        }
      }
    })

    return {
      summary: `Reconstructed sample chronology for ${scopeLabel} (${previewEvents.length} of ${scopedEvents.length} mock events shown):`,
      bullets:
        previewEvents.length > 0
          ? previewEvents.map(
              (event) =>
                `${event.display_date} · ${event.display_time} — ${event.title}`,
            )
          : ['No chronological sample events are available for this selection.'],
      citations: buildCitations(
        Object.keys(pageMap).slice(0, 3),
        pageMap,
        documents,
      ),
    }
  }

  // Intent 5: Summary / key findings
  if (
    normalized.includes('summar') ||
    normalized.includes('finding') ||
    normalized.includes('overview') ||
    normalized.includes('key')
  ) {
    const docList = scopedDocs.slice(0, 3)
    const pageMap = {}
    docList.forEach((doc) => {
      pageMap[doc.document_id] = {
        page: doc.pages ? Math.min(2, doc.pages) : 1,
        excerpt: doc.key_findings?.[0] || doc.extracted_preview,
      }
    })

    return {
      summary: `Mock evidence digest for ${scopeLabel} covering ${scopedDocs.length} documents, ${scopedClaims.length} extracted claims, and ${scopedContradictions.length} flagged contradictions:`,
      bullets:
        scopedClaims.length > 0
          ? scopedClaims.slice(0, 4).map((claim) => claim.statement)
          : [
              'No analyzed sample claims are linked to this case yet. Upload mock evidence in the Document Library to populate records.',
            ],
      citations: buildCitations(
        docList.map((doc) => doc.document_id),
        pageMap,
        documents,
      ),
    }
  }

  // Sensible fallback
  const fallbackDocs = scopedDocs.slice(0, 2)
  const fallbackMap = {}
  fallbackDocs.forEach((doc) => {
    fallbackMap[doc.document_id] = {
      page: 1,
      excerpt: doc.key_findings?.[0] || doc.extracted_preview,
    }
  })

  return {
    summary: `This local mock preview does not run live AI inference for custom queries, but here is the closest sample context across ${scopeLabel} (${scopedDocs.length} documents · ${scopedClaims.length} claims · ${scopedContradictions.length} contradictions):`,
    bullets: [
      activeCase
        ? `Case status is "${activeCase.status.replace('_', ' ')}" with ${activeCase.progress}% mock extraction progress.`
        : 'Try one of the suggested prompts above to inspect causes, response timing, contradictions, summaries, or chronology.',
      scopedContradictions[0]
        ? `Most notable conflict: ${scopedContradictions[0].title}.`
        : 'No mock contradictions are currently flagged for this selection.',
      'When connected to the FastAPI + Bedrock RAG backend in Prompt 5, this input will query real indexed document chunks.',
    ],
    citations: buildCitations(
      fallbackDocs.map((doc) => doc.document_id),
      fallbackMap,
      documents,
    ),
  }
}
