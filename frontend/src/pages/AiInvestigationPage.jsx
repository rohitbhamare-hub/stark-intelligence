import {
  FileStack,
  MessageSquare,
  Send,
  Sparkles,
  Trash2,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import ChatMessage from '../components/intelligence/ChatMessage'
import ClaimsAndSummariesPanel from '../components/intelligence/ClaimsAndSummariesPanel'
import { SUGGESTED_QUESTIONS } from '../data/mockIntelligenceData'
import { askInvestigationQuestion } from '../services/aiChatService'

function formatTimeNow() {
  return new Date().toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  })
}

function AiInvestigationPage({
  investigations,
  documents,
  contradictions,
  claims,
  timelineEvents,
  onOpenDocument,
}) {
  const [activeTab, setActiveTab] = useState('chat') // chat | claims
  const [selectedCaseId, setSelectedCaseId] = useState('CASE-2026-041')
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([])
  const [isThinking, setIsThinking] = useState(false)
  const thinkingTimerRef = useRef(null)
  const messagesEndRef = useRef(null)
  const messageIdCounterRef = useRef(1)

  useEffect(() => {
    return () => {
      if (thinkingTimerRef.current) {
        clearTimeout(thinkingTimerRef.current)
      }
    }
  }, [])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages, isThinking])

  function sendQuestion(rawQuestion) {
    const trimmed = rawQuestion.trim()
    if (!trimmed || isThinking) return

    const userId = `msg-u-${messageIdCounterRef.current}`
    messageIdCounterRef.current += 1
    const userMessage = {
      id: userId,
      role: 'user',
      content: trimmed,
      timestamp: formatTimeNow(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setIsThinking(true)

    if (thinkingTimerRef.current) {
      clearTimeout(thinkingTimerRef.current)
    }

    thinkingTimerRef.current = setTimeout(async () => {
      try {
        const reply = await askInvestigationQuestion({
          question: trimmed,
          caseId: selectedCaseId,
          investigations,
          documents,
          contradictions,
          claims,
          timelineEvents,
        })

        const assistantId = `msg-a-${messageIdCounterRef.current}`
        messageIdCounterRef.current += 1
        setMessages((prev) => [
          ...prev,
          {
            id: assistantId,
            role: 'assistant',
            summary: reply.summary,
            bullets: reply.bullets,
            citations: reply.citations,
            timestamp: formatTimeNow(),
          },
        ])
      } catch (error) {
        const errorId = `msg-e-${messageIdCounterRef.current}`
        messageIdCounterRef.current += 1
        setMessages((prev) => [
          ...prev,
          {
            id: errorId,
            role: 'error',
            content: error.message || 'Unable to process question right now.',
            timestamp: formatTimeNow(),
          },
        ])
      } finally {
        setIsThinking(false)
        thinkingTimerRef.current = null
      }
    }, 650)
  }

  function handleFormSubmit(event) {
    event.preventDefault()
    sendQuestion(input)
  }

  function handleClearConversation() {
    if (thinkingTimerRef.current) {
      clearTimeout(thinkingTimerRef.current)
      thinkingTimerRef.current = null
    }
    setIsThinking(false)
    setMessages([])
  }

  const scopedDocCount = selectedCaseId
    ? documents.filter((doc) => doc.case_id === selectedCaseId).length
    : documents.length

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="flex flex-col gap-4 border-b border-slate-800/80 pb-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-amber-500/25 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-medium text-amber-300">
            <Sparkles className="h-3 w-3" />
            Sample / Mock Analysis — No Live AI Inference
          </div>
          <h2 className="text-2xl font-semibold tracking-tight text-white">
            AI Investigation Workspace
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-400">
            Explore simulated evidence Q&amp;A with clickable source citations,
            extracted claims, and document summaries grounded in local mock
            records.
          </p>
        </div>

        {/* Case selector */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex flex-col">
            <label
              htmlFor="ai-case-select"
              className="mb-1 text-[10px] font-semibold tracking-wider text-slate-500 uppercase"
            >
              Active Scope
            </label>
            <select
              id="ai-case-select"
              value={selectedCaseId}
              onChange={(event) => setSelectedCaseId(event.target.value)}
              className="h-9 min-w-[230px] rounded-lg border border-slate-700/90 bg-[#0f1623] px-3 text-xs font-medium text-slate-100 focus:border-sky-500/60 focus:outline-none"
            >
              <option value="">All Investigations ({documents.length} docs)</option>
              {investigations.map((item) => (
                <option key={item.case_id} value={item.case_id}>
                  {item.case_id} — {item.title}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Primary tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-lg border border-slate-800 bg-[#0f1623] p-1">
          <button
            type="button"
            onClick={() => setActiveTab('chat')}
            className={`inline-flex items-center gap-2 rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors ${
              activeTab === 'chat'
                ? 'bg-sky-500/15 text-sky-300 ring-1 ring-inset ring-sky-500/30'
                : 'text-slate-400 hover:text-slate-100'
            }`}
          >
            <MessageSquare className="h-3.5 w-3.5" />
            Investigation Chat
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('claims')}
            className={`inline-flex items-center gap-2 rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors ${
              activeTab === 'claims'
                ? 'bg-sky-500/15 text-sky-300 ring-1 ring-inset ring-sky-500/30'
                : 'text-slate-400 hover:text-slate-100'
            }`}
          >
            <FileStack className="h-3.5 w-3.5" />
            Claims &amp; Summaries
          </button>
        </div>

        {activeTab === 'chat' && messages.length > 0 && (
          <button
            type="button"
            onClick={handleClearConversation}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-[#0f1623] px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-rose-500/40 hover:bg-rose-500/10 hover:text-rose-300"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear conversation
          </button>
        )}
      </div>

      {/* Tab 1: Chat */}
      {activeTab === 'chat' && (
        <div className="grid gap-5 xl:grid-cols-12">
          {/* Chat surface */}
          <section className="flex min-h-[540px] flex-col overflow-hidden rounded-xl border border-slate-800/90 bg-[#0f1623] xl:col-span-8">
            <div className="flex items-center justify-between border-b border-slate-800/80 px-5 py-3">
              <div>
                <p className="text-xs font-semibold text-white">
                  Simulated Evidence Q&amp;A
                </p>
                <p className="text-[11px] text-slate-400">
                  Scope: {selectedCaseId || 'All Cases'} · {scopedDocCount}{' '}
                  {scopedDocCount === 1 ? 'document' : 'documents'} indexed in
                  mock store
                </p>
              </div>
              <span className="rounded-full border border-slate-700 bg-slate-800/80 px-2.5 py-0.5 text-[10px] font-medium text-slate-300">
                Mock RAG Preview
              </span>
            </div>

            {/* Messages pane */}
            <div className="scrollbar-thin flex-1 space-y-5 overflow-y-auto px-5 py-5">
              {messages.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-8 text-center">
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-500/25 bg-cyan-500/10 text-cyan-400">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <h3 className="text-sm font-semibold text-white">
                    Ask a question about your evidence
                  </h3>
                  <p className="mt-1 max-w-md text-xs leading-relaxed text-slate-400">
                    Choose a suggested prompt below or enter your own question.
                    Responses are generated locally from fictional mock records
                    with clickable citations.
                  </p>

                  <div className="mt-5 flex max-w-xl flex-wrap justify-center gap-2">
                    {SUGGESTED_QUESTIONS.map((question) => (
                      <button
                        key={question}
                        type="button"
                        onClick={() => sendQuestion(question)}
                        className="rounded-lg border border-slate-700/80 bg-[#090d16] px-3 py-2 text-xs text-slate-200 transition-colors hover:border-cyan-500/50 hover:bg-cyan-500/10 hover:text-cyan-200"
                      >
                        {question}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <>
                  {messages.map((msg) => (
                    <ChatMessage
                      key={msg.id}
                      message={msg}
                      onOpenDocument={onOpenDocument}
                    />
                  ))}

                  {isThinking && (
                    <div className="flex items-start gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-500/10 text-cyan-400">
                        <Sparkles className="h-4 w-4 animate-pulse" />
                      </div>
                      <div className="inline-flex items-center gap-2 rounded-2xl rounded-tl-sm border border-slate-800 bg-[#0c1220] px-4 py-3 text-xs text-slate-400">
                        <span>Reviewing sample mock citations</span>
                        <span className="inline-flex gap-1">
                          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-cyan-400 [animation-delay:0ms]" />
                          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-cyan-400 [animation-delay:150ms]" />
                          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-cyan-400 [animation-delay:300ms]" />
                        </span>
                      </div>
                    </div>
                  )}
                </>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input bar */}
            <form
              onSubmit={handleFormSubmit}
              className="border-t border-slate-800/80 bg-[#0c1220]/70 p-4"
            >
              <div className="flex items-center gap-2.5">
                <input
                  type="text"
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  disabled={isThinking}
                  placeholder="Ask about causes, conflicting timestamps, or key findings..."
                  aria-label="Ask investigation question"
                  className="h-10 flex-1 rounded-lg border border-slate-700/90 bg-[#090d16] px-3.5 text-sm text-slate-100 placeholder-slate-500 focus:border-sky-500 focus:ring-1 focus:ring-sky-500/40 focus:outline-none disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isThinking}
                  className="inline-flex h-10 shrink-0 items-center gap-2 rounded-lg bg-sky-500 px-4 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Send</span>
                </button>
              </div>
              <p className="mt-2 text-[11px] text-slate-500">
                Local mock mode: click any citation card in an answer to inspect
                the source document details.
              </p>
            </form>
          </section>

          {/* Suggested questions side rail */}
          <aside className="space-y-4 xl:col-span-4">
            <div className="rounded-xl border border-slate-800/90 bg-[#0f1623] p-5">
              <h3 className="text-sm font-semibold text-white">
                Suggested Prompts
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Click any prompt to run a sample mock query against the selected
                scope.
              </p>
              <div className="mt-3.5 space-y-2">
                {SUGGESTED_QUESTIONS.map((question) => (
                  <button
                    key={`rail-${question}`}
                    type="button"
                    disabled={isThinking}
                    onClick={() => sendQuestion(question)}
                    className="w-full rounded-lg border border-slate-800 bg-[#090d16] px-3.5 py-2.5 text-left text-xs text-slate-200 transition-colors hover:border-cyan-500/40 hover:bg-cyan-500/[0.06] hover:text-cyan-200 disabled:opacity-50"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-slate-800/90 bg-[#0f1623] p-5">
              <h3 className="text-xs font-semibold tracking-wider text-slate-300 uppercase">
                How This Preview Works
              </h3>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-400">
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                  <span>
                    Uses a local JavaScript mock matcher over fictional case
                    records.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                  <span>
                    No Amazon Bedrock, ChromaDB, or FastAPI calls are made yet.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                  <span>
                    Every attached citation opens the corresponding document
                    detail drawer.
                  </span>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      )}

      {/* Tab 2: Claims & Summaries */}
      {activeTab === 'claims' && (
        <ClaimsAndSummariesPanel
          claims={claims}
          documents={documents}
          investigations={investigations}
          selectedCaseId={selectedCaseId}
          onOpenDocument={onOpenDocument}
        />
      )}
    </div>
  )
}

export default AiInvestigationPage
