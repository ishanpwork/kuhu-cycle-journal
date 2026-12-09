import React, { useState } from 'react';
import { Check, KeyRound, Send, Sparkles, Wand2, X } from 'lucide-react';
import {
  askGeminiCoach,
  getGeminiProxyUrl,
  isGeminiAvailable,
  parseCheckinWithGemini,
  parseNaturalCheckinOffline,
} from '../lib/geminiAi';
import { createEmptyLog } from '../lib/storage';
import type { CyclePrediction, DailyLog, UserSettings } from '../types/cycle';
import { MascotCompanion } from './MascotCompanion';

interface KuhuAiModalProps {
  dateKey: string;
  initialLog?: DailyLog;
  logs: DailyLog[];
  prediction: CyclePrediction;
  settings: UserSettings;
  onSaveLog: (log: DailyLog) => Promise<void>;
  onSaveApiKey: (apiKey: string | undefined) => void;
  onClose: () => void;
}

const STARTER_PROMPTS = [
  'Why might I feel this way today?',
  'Explain my BBT & fertile window',
  'Warm drink & gentle movement ideas',
];

export const KuhuAiModal: React.FC<KuhuAiModalProps> = ({
  dateKey,
  initialLog,
  logs,
  prediction,
  settings,
  onSaveLog,
  onSaveApiKey,
  onClose,
}) => {
  const [mode, setMode] = useState<'ask' | 'smart_log'>('ask');
  const [query, setQuery] = useState('');
  const [answer, setAnswer] = useState<string | null>(null);
  const [parsedPreview, setParsedPreview] = useState<DailyLog | null>(null);
  const [keyDraft, setKeyDraft] = useState(settings.geminiApiKey ?? '');
  const hasCustomKey = Boolean(settings.geminiApiKey?.trim());
  const hasProxy = Boolean(getGeminiProxyUrl());
  const aiReady = isGeminiAvailable(settings.geminiApiKey);
  const [showKeyBox, setShowKeyBox] = useState(!aiReady);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAsk = async (promptText?: string) => {
    const q = (promptText ?? query).trim();
    if (!q || busy) return;
    if (!aiReady) {
      setShowKeyBox(true);
      setError('Add your free Google AI Studio Gemini key below (or switch to Smart log—it works offline!).');
      return;
    }

    setBusy(true);
    setError(null);
    try {
      const reply = await askGeminiCoach(settings.geminiApiKey, q, prediction, logs, settings);
      setAnswer(reply);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not reach Gemini right now.');
    } finally {
      setBusy(false);
    }
  };

  const handleParseLog = async () => {
    const raw = query.trim();
    if (!raw || busy) return;
    const base = initialLog ?? createEmptyLog(dateKey);

    setBusy(true);
    setError(null);
    try {
      const result = aiReady
        ? await parseCheckinWithGemini(settings.geminiApiKey, raw, base)
        : parseNaturalCheckinOffline(raw, base);
      setParsedPreview(result);
    } finally {
      setBusy(false);
    }
  };

  const handleApplyParsed = async () => {
    if (!parsedPreview) return;
    await onSaveLog(parsedPreview);
    onClose();
  };

  return (
    <div className="sheet-backdrop" role="dialog" aria-modal="true" aria-label="Ask Kuhu AI">
      <div className="sheet-panel">
        <div className="sheet-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <MascotCompanion phase={prediction.currentPhase} size={42} mood="happy" />
            <div>
              <h2 className="section-heading" style={{ margin: 0 }}>
                Ask Kuhu AI
              </h2>
              <p className="section-sub">
                {aiReady ? 'Gemini 2.5 Flash · De-identified' : 'Offline smart parser ready'}
              </p>
            </div>
          </div>
          <button type="button" className="cal-nav-btn" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <div className="sheet-body">
          {/* Clean mode toggle */}
          <div className="chip-group">
            <button
              type="button"
              className={`chip ${mode === 'ask' ? 'active menstrual' : ''}`}
              onClick={() => {
                setMode('ask');
                setError(null);
              }}
            >
              <Sparkles size={14} />
              Ask cycle coach
            </button>
            <button
              type="button"
              className={`chip ${mode === 'smart_log' ? 'active fertile' : ''}`}
              onClick={() => {
                setMode('smart_log');
                setError(null);
              }}
            >
              <Wand2 size={14} />
              Smart chat-to-log
            </button>
            <button
              type="button"
              className="chip"
              onClick={() => setShowKeyBox((v) => !v)}
            >
              <KeyRound size={14} />
              {hasCustomKey ? 'Custom key' : hasProxy ? 'Built-in AI' : 'Add Gemini key'}
            </button>
          </div>

          {showKeyBox && (
            <div className="bridge-guide-box">
              <label className="field-label" htmlFor="gemini-key-inline">
                {hasProxy
                  ? 'Built-in Kuhu Gemini AI is active · Optional custom key override'
                  : 'Free Gemini API Key (Google AI Studio · stays on iPhone)'}
              </label>
              <div style={{ display: 'flex', gap: 8 }}>
                <input
                  id="gemini-key-inline"
                  type="password"
                  placeholder="AIza..."
                  className="text-input"
                  value={keyDraft}
                  onChange={(e) => setKeyDraft(e.target.value)}
                />
                <button
                  type="button"
                  className="btn-primary"
                  style={{ flex: '0 0 auto' }}
                  onClick={() => {
                    onSaveApiKey(keyDraft.trim() || undefined);
                    setShowKeyBox(false);
                    setError(null);
                  }}
                >
                  Save
                </button>
              </div>
            </div>
          )}

          {mode === 'ask' && (
            <>
              <div className="quick-chip-scroll">
                {STARTER_PROMPTS.map((p) => (
                  <button
                    key={p}
                    type="button"
                    className="chip"
                    onClick={() => {
                      setQuery(p);
                      void handleAsk(p);
                    }}
                  >
                    {p}
                  </button>
                ))}
              </div>

              <div style={{ display: 'flex', gap: 8 }}>
                <input
                  type="text"
                  className="text-input"
                  placeholder="Ask about cramps, phase, BBT, cravings..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') void handleAsk();
                  }}
                />
                <button
                  type="button"
                  className="btn-primary"
                  style={{ flex: '0 0 auto' }}
                  disabled={busy}
                  onClick={() => void handleAsk()}
                >
                  <Send size={16} />
                </button>
              </div>

              {answer && (
                <div className="bridge-guide-box" style={{ color: 'var(--ink-primary)', whiteSpace: 'pre-line' }}>
                  {answer}
                </div>
              )}
            </>
          )}

          {mode === 'smart_log' && (
            <>
              <textarea
                rows={2}
                className="textarea-input"
                placeholder='Type naturally, e.g. "crampy, bloated, slept 7.5h, 6 glasses water, temp 36.7"'
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button type="button" className="btn-secondary" disabled={busy} onClick={() => void handleParseLog()}>
                <Wand2 size={16} />
                {busy ? 'Reading note...' : 'Extract check-in fields'}
              </button>

              {parsedPreview && (
                <div className="bridge-guide-box" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <strong>Ready to save for {dateKey}:</strong>
                  <div className="chip-group">
                    {parsedPreview.flow !== 'none' && (
                      <span className="chip active menstrual">Flow: {parsedPreview.flow}</span>
                    )}
                    {parsedPreview.symptoms.map((s) => (
                      <span key={s} className="chip active">
                        {s}
                      </span>
                    ))}
                    {parsedPreview.moods.map((m) => (
                      <span key={m} className="chip active">
                        {m}
                      </span>
                    ))}
                    {parsedPreview.bbtCelsius !== undefined && (
                      <span className="chip active fertile">{parsedPreview.bbtCelsius}°C</span>
                    )}
                    {parsedPreview.sleepHours !== undefined && (
                      <span className="chip active fertile">{parsedPreview.sleepHours}h sleep</span>
                    )}
                    {parsedPreview.waterGlasses !== undefined && (
                      <span className="chip active fertile">{parsedPreview.waterGlasses} water</span>
                    )}
                    {parsedPreview.ovulationTest !== 'none' && (
                      <span className="chip active fertile">LH: {parsedPreview.ovulationTest}</span>
                    )}
                  </div>
                  <button type="button" className="btn-primary" onClick={() => void handleApplyParsed()}>
                    <Check size={16} />
                    Save to today
                  </button>
                </div>
              )}
            </>
          )}

          {error && (
            <p style={{ margin: 0, color: 'var(--accent-menstrual)', fontSize: '0.84rem', fontWeight: 600 }}>
              {error}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
