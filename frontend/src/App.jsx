import React, { useEffect, useMemo, useRef, useState } from 'react';
import DonutChart from './components/DonutChart.jsx';
import QuestionExplorer from './components/QuestionExplorer.jsx';
import {
  CATEGORY_ORDER,
  DEFAULT_THRESHOLDS,
  STRINGS,
  buildDemoResult,
  formatBytes,
  formatScore,
  formatSigned,
} from './i18n.js';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000';
const MAX_FILE_BYTES = 15 * 1024 * 1024;

export default function App() {
  const [lang, setLang] = useState('en');
  const [thresholds, setThresholds] = useState(DEFAULT_THRESHOLDS);
  const [file, setFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [category, setCategory] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [copied, setCopied] = useState(false);

  const fileInputRef = useRef(null);
  const resultRef = useRef(null);

  const t = STRINGS[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    let active = true;
    fetch(`${API_BASE}/api/v1/categories`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data && typeof data === 'object' && !Array.isArray(data)) {
          setThresholds((prev) => ({ ...prev, ...data }));
        }
      })
      .catch(() => {
        // Silently keep built-in default thresholds when backend is unreachable
      });
    return () => {
      active = false;
    };
  }, []);

  const orderedCategories = useMemo(() => {
    const keys = Object.keys(thresholds);
    const ordered = CATEGORY_ORDER.filter((k) => keys.includes(k));
    const extras = keys.filter((k) => !CATEGORY_ORDER.includes(k));
    return [...ordered, ...extras];
  }, [thresholds]);

  const activeStep = result ? 3 : file ? 2 : 1;

  // Derived result metrics that update instantly when switching category in "What-if" view
  const activeMetrics = useMemo(() => {
    if (!result) return null;
    const cat = result.category;
    const threshold = thresholds[cat] ?? result.qualifying_marks;
    const diff = Number((result.raw_marks - threshold).toFixed(2));
    return {
      threshold,
      diff,
      passed: result.raw_marks >= threshold,
      percentOfTotal: Math.min(100, Math.max(0, (result.raw_marks / result.total_questions) * 100)),
      thresholdPercent: Math.min(100, Math.max(0, (threshold / result.total_questions) * 100)),
    };
  }, [result, thresholds]);

  const validateAndSetFile = (picked) => {
    if (!picked) return;
    const isPdf = picked.type === 'application/pdf' || picked.name.toLowerCase().endsWith('.pdf');
    if (!isPdf) {
      setError(t.errNotPdf);
      return;
    }
    if (picked.size > MAX_FILE_BYTES) {
      setError(t.errTooLarge);
      return;
    }
    setFile(picked);
    setError('');
    setResult(null);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (busy) return;
    const dropped = e.dataTransfer?.files?.[0];
    validateAndSetFile(dropped);
  };

  const clearFile = () => {
    setFile(null);
    setError('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const scrollToResult = () => {
    requestAnimationFrame(() => {
      resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!file || !category) {
      setError(t.errSelectBoth);
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setError(t.errTooLarge);
      return;
    }

    setBusy(true);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('category', category);

      const res = await fetch(`${API_BASE}/api/v1/analyze`, {
        method: 'POST',
        body: formData,
      });

      const contentType = res.headers.get('content-type') || '';
      let payload = null;
      if (contentType.includes('application/json')) {
        payload = await res.json().catch(() => null);
      }

      if (!res.ok) {
        const message =
          payload && typeof payload.detail === 'string'
            ? payload.detail
            : contentType.includes('application/json')
              ? t.errGeneric
              : t.errServer;
        throw new Error(message);
      }

      if (!payload || !Array.isArray(payload.questions)) {
        throw new Error(t.errServer);
      }

      setResult({ ...payload, isDemo: false });
      setFilter('all');
      setSearch('');
      scrollToResult();
    } catch (err) {
      if (err instanceof TypeError) {
        setError(t.errNetwork);
      } else {
        setError(err?.message || t.errGeneric);
      }
    } finally {
      setBusy(false);
    }
  };

  const handleLoadDemo = () => {
    const demoCat = category || 'General';
    setCategory(demoCat);
    setError('');
    setResult(buildDemoResult(demoCat, thresholds));
    setFilter('all');
    setSearch('');
    scrollToResult();
  };

  const handleSwitchCategoryLive = (nextCategory) => {
    setCategory(nextCategory);
    setResult((prev) => (prev ? { ...prev, category: nextCategory } : prev));
  };

  const handleReset = () => {
    setResult(null);
    setFilter('all');
    setSearch('');
    setError('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStatFilter = (statusKey) => {
    setFilter((prev) => (prev === statusKey ? 'all' : statusKey));
    document.getElementById('question-breakdown')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  const getSummaryText = () => {
    if (!result || !activeMetrics) return '';
    const catName = t.categories[result.category]?.name || result.category;
    const status = activeMetrics.passed ? t.passLabel : t.failLabel;
    const demoTag = result.isDemo ? ' [DEMO]' : '';
    return `Bihar STET 2026${demoTag}\nScore: ${result.raw_marks}/${result.total_questions} (${result.percentage}%)\nCategory: ${catName} (Cutoff: ${formatScore(activeMetrics.threshold)})\nCorrect: ${result.correct} | Incorrect: ${result.incorrect} | Unattempted: ${result.unattempted}\nStatus: ${status} (Provisional raw score)`;
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(getSummaryText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleShareWhatsApp = () => {
    const msg = getSummaryText();
    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="page-bg">
      <main className="container">
        <header className="topbar">
          <div className="brand-group">
            <span className="brand">
              STET<span>check.</span>
            </span>
            <span className="brand-sub">{t.brandSub}</span>
          </div>
          <button
            type="button"
            className="btn-lang"
            onClick={() => setLang((prev) => (prev === 'en' ? 'hi' : 'en'))}
          >
            {t.switchLang}
          </button>
        </header>

        <section className="hero">
          <span className="eyebrow">{t.eyebrow}</span>
          <h1>{t.heroTitle}</h1>
          <p className="hero-subtitle">{t.heroSubtitle}</p>
          {!result && (
            <div className="hero-cta">
              <button type="button" className="btn-demo" onClick={handleLoadDemo}>
                <span aria-hidden="true">✦</span> {t.tryDemo}
              </button>
              <span className="demo-note">{t.demoNote}</span>
            </div>
          )}
        </section>

        <ol className="stepper" aria-label="Progress">
          {[
            { num: 1, label: t.step1 },
            { num: 2, label: t.step2 },
            { num: 3, label: t.step3 },
          ].map((step) => {
            const done = activeStep > step.num || (step.num === 3 && Boolean(result));
            const current = activeStep === step.num && !done;
            return (
              <li
                key={step.num}
                className={`step-item ${done ? 'done' : ''} ${current ? 'current' : ''}`}
              >
                <span className="step-circle">{done ? '✓' : step.num}</span>
                <span className="step-label">{step.label}</span>
              </li>
            );
          })}
        </ol>

        <form className="panel upload-form" onSubmit={handleSubmit} noValidate>
          <div className="field-block">
            <label htmlFor="pdf-input" className="field-label">
              {t.uploadLabel}
            </label>

            {!file ? (
              <div
                className={`dropzone ${isDragging ? 'dragging' : ''} ${busy ? 'disabled' : ''}`}
                onDragOver={(e) => {
                  e.preventDefault();
                  if (!busy) setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                onClick={() => !busy && fileInputRef.current?.click()}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if ((e.key === 'Enter' || e.key === ' ') && !busy) {
                    e.preventDefault();
                    fileInputRef.current?.click();
                  }
                }}
              >
                <div className="drop-icon" aria-hidden="true">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="17 8 12 3 7 8" />
                    <line x1="12" y1="3" x2="12" y2="15" />
                  </svg>
                </div>
                <strong className="drop-title">{t.dropTitle}</strong>
                <span className="drop-or">{t.dropOr}</span>
                <small className="drop-meta">{t.uploadMeta}</small>
              </div>
            ) : (
              <div className="file-card">
                <div className="file-icon" aria-hidden="true">
                  PDF
                </div>
                <div className="file-info">
                  <strong className="file-name" title={file.name}>
                    {file.name}
                  </strong>
                  <span className="file-meta">
                    {formatBytes(file.size)} · <span className="ready-text">✓ {t.readyBadge}</span>
                  </span>
                </div>
                <div className="file-actions">
                  <button
                    type="button"
                    className="btn-link"
                    disabled={busy}
                    onClick={() => fileInputRef.current?.click()}
                  >
                    {t.changeFile}
                  </button>
                  <button
                    type="button"
                    className="btn-link danger"
                    disabled={busy}
                    onClick={clearFile}
                  >
                    {t.removeFile}
                  </button>
                </div>
              </div>
            )}

            <input
              ref={fileInputRef}
              id="pdf-input"
              type="file"
              accept="application/pdf,.pdf"
              className="sr-only"
              disabled={busy}
              onChange={(e) => validateAndSetFile(e.target.files?.[0])}
            />
          </div>

          <div className="field-block">
            <span className="field-label">{t.categoryLabel}</span>
            <p className="field-hint">{t.categoryHint}</p>
            <div className="category-grid" role="radiogroup" aria-label={t.categoryLabel}>
              {orderedCategories.map((key) => {
                const isSelected = category === key;
                const info = t.categories[key] || { name: key, short: key };
                const cutoff = thresholds[key];
                return (
                  <button
                    key={key}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    disabled={busy}
                    className={`cat-card ${isSelected ? 'selected' : ''}`}
                    onClick={() => {
                      setCategory(key);
                      setError('');
                    }}
                  >
                    <span className="cat-top">
                      <span className="cat-short">{info.short}</span>
                      {isSelected && <span className="cat-check" aria-hidden="true">✓</span>}
                    </span>
                    <span className="cat-name">{info.name}</span>
                    <span className="cat-cutoff">
                      {formatScore(cutoff)} <small>{t.marksUnit}</small>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {error && (
            <div role="alert" className="alert-error">
              <span>{error}</span>
              <button type="button" className="alert-close" aria-label="Dismiss" onClick={() => setError('')}>
                ×
              </button>
            </div>
          )}

          <button type="submit" className="btn-primary" disabled={busy}>
            {busy ? (
              <span className="btn-loading">
                <span className="spinner" aria-hidden="true" />
                {t.analyzingBtn}
              </span>
            ) : (
              t.calculateBtn
            )}
          </button>

          {busy && <p className="analyzing-sub">{t.analyzingSub}</p>}

          <p className="privacy-note">
            <span aria-hidden="true">🔒</span> {t.privacyNote}
          </p>
        </form>

        {result && activeMetrics && (
          <section ref={resultRef} className="panel results-panel" aria-live="polite">
            {result.isDemo && (
              <div className="demo-banner">
                <span>{t.demoBanner}</span>
                <button type="button" className="btn-secondary btn-sm" onClick={handleReset}>
                  {t.uploadRealBtn}
                </button>
              </div>
            )}

            <div className="result-hero">
              <div className="result-summary">
                <span className="eyebrow">{t.resultEyebrow}</span>
                <div className="score-display">
                  <h2>{result.raw_marks}</h2>
                  <span className="score-total">/ {result.total_questions}</span>
                </div>
                <p className="result-subject">
                  {result.subject} · {t.categories[result.category]?.name || result.category}
                </p>
                <div className={`verdict-pill ${activeMetrics.passed ? 'pass' : 'fail'}`}>
                  <span>{activeMetrics.passed ? '✓' : '!'}</span>
                  <span>{activeMetrics.passed ? t.passLabel : t.failLabel}</span>
                </div>
                <p className="verdict-detail">
                  <strong>{formatScore(Math.abs(activeMetrics.diff))}</strong>{' '}
                  {activeMetrics.diff > 0
                    ? t.aboveBy
                    : activeMetrics.diff < 0
                      ? t.shortBy
                      : t.exactBy}{' '}
                  ({formatScore(activeMetrics.threshold)} {t.marksUnit}) · {result.attempted}{' '}
                  {t.attemptedOf} {result.total_questions}
                </p>
              </div>

              <DonutChart
                counts={{
                  correct: result.correct,
                  incorrect: result.incorrect,
                  unattempted: result.unattempted,
                }}
                total={result.total_questions}
                activeFilter={filter}
                onSelectFilter={handleStatFilter}
                t={t}
              />
            </div>

            <div className="progress-block">
              <div className="progress-labels">
                <span>0</span>
                <span>
                  {t.progressThreshold}: <strong>{formatScore(activeMetrics.threshold)}</strong>
                </span>
                <span>{result.total_questions}</span>
              </div>
              <div className="progress-track">
                <div
                  className={`progress-fill ${activeMetrics.passed ? 'pass' : 'fail'}`}
                  style={{ width: `${activeMetrics.percentOfTotal}%` }}
                />
                <div
                  className="progress-marker"
                  style={{ left: `${activeMetrics.thresholdPercent}%` }}
                  title={`${t.progressThreshold}: ${formatScore(activeMetrics.threshold)}`}
                />
              </div>
            </div>

            <div className="stats-grid">
              <button
                type="button"
                className={`stat-card clickable correct ${filter === 'correct' ? 'active' : ''}`}
                onClick={() => handleStatFilter('correct')}
              >
                <small>{t.statCorrect}</small>
                <b>{result.correct}</b>
              </button>
              <button
                type="button"
                className={`stat-card clickable incorrect ${filter === 'incorrect' ? 'active' : ''}`}
                onClick={() => handleStatFilter('incorrect')}
              >
                <small>{t.statIncorrect}</small>
                <b>{result.incorrect}</b>
              </button>
              <button
                type="button"
                className={`stat-card clickable unattempted ${filter === 'unattempted' ? 'active' : ''}`}
                onClick={() => handleStatFilter('unattempted')}
              >
                <small>{t.statUnattempted}</small>
                <b>{result.unattempted}</b>
              </button>
              <div className="stat-card">
                <small>{t.statPercentage}</small>
                <b>{result.percentage}%</b>
              </div>
              <div className="stat-card">
                <small>{t.statQualifying}</small>
                <b>{formatScore(activeMetrics.threshold)}</b>
              </div>
              <div className={`stat-card ${activeMetrics.diff >= 0 ? 'diff-pos' : 'diff-neg'}`}>
                <small>{t.statDifference}</small>
                <b>{formatSigned(activeMetrics.diff)}</b>
              </div>
            </div>
            <p className="stats-hint">{t.statClickHint}</p>

            <div className="compare-box">
              <div className="compare-head">
                <h3>{t.compareTitle}</h3>
                <small>{t.compareHint}</small>
              </div>
              <div className="compare-bars">
                {orderedCategories.map((catKey) => {
                  const cutoff = thresholds[catKey];
                  const passed = result.raw_marks >= cutoff;
                  const active = result.category === catKey;
                  const scorePct = Math.min(100, (result.raw_marks / result.total_questions) * 100);
                  const cutoffPct = Math.min(100, (cutoff / result.total_questions) * 100);
                  return (
                    <button
                      key={catKey}
                      type="button"
                      className={`compare-row ${active ? 'active' : ''}`}
                      onClick={() => handleSwitchCategoryLive(catKey)}
                    >
                      <span className="compare-label">
                        {t.categories[catKey]?.short || catKey}
                      </span>
                      <span className="compare-track">
                        <span
                          className={`compare-fill ${passed ? 'pass' : 'fail'}`}
                          style={{ width: `${scorePct}%` }}
                        />
                        <span className="compare-marker" style={{ left: `${cutoffPct}%` }} />
                      </span>
                      <span className={`compare-badge ${passed ? 'pass' : 'fail'}`}>
                        {formatScore(cutoff)} · {passed ? '✓' : '✕'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="notice-box">{t.disclaimer}</div>

            <div className="action-bar">
              <button type="button" className="btn-secondary" onClick={() => window.print()}>
                {t.printBtn}
              </button>
              <button type="button" className="btn-secondary" onClick={handleCopySummary}>
                {copied ? `✓ ${t.copiedBtn}` : t.copyBtn}
              </button>
              <button type="button" className="btn-whatsapp" onClick={handleShareWhatsApp}>
                {t.whatsappBtn}
              </button>
              <button type="button" className="btn-ghost" onClick={handleReset}>
                {t.resetBtn}
              </button>
            </div>

            <QuestionExplorer
              questions={result.questions}
              counts={{
                correct: result.correct,
                incorrect: result.incorrect,
                unattempted: result.unattempted,
              }}
              filter={filter}
              onFilterChange={setFilter}
              search={search}
              onSearchChange={setSearch}
              t={t}
            />
          </section>
        )}

        <footer className="footer">{t.footer}</footer>
      </main>
    </div>
  );
}
