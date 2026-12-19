import React, { useMemo, useState } from 'react';

export default function QuestionExplorer({
  questions,
  counts,
  filter,
  onFilterChange,
  search,
  onSearchChange,
  t,
}) {
  const [viewMode, setViewMode] = useState('table');
  const [selectedQuestion, setSelectedQuestion] = useState(null);

  const normalizedSearch = search.trim();

  const filtered = useMemo(() => {
    return questions.filter((q) => {
      const matchesFilter = filter === 'all' || q.status === filter;
      const matchesSearch = !normalizedSearch || String(q.question) === normalizedSearch;
      return matchesFilter && matchesSearch;
    });
  }, [questions, filter, normalizedSearch]);

  const filterTabs = [
    { key: 'all', label: t.filterAll, count: questions.length },
    { key: 'correct', label: t.filterCorrect, count: counts.correct },
    { key: 'incorrect', label: t.filterIncorrect, count: counts.incorrect },
    { key: 'unattempted', label: t.filterUnattempted, count: counts.unattempted },
  ];

  const statusText = (status) => {
    if (status === 'correct') return `✓ ${t.filterCorrect}`;
    if (status === 'incorrect') return `✕ ${t.filterIncorrect}`;
    return `– ${t.filterUnattempted}`;
  };

  const resetAll = () => {
    onFilterChange('all');
    onSearchChange('');
    setSelectedQuestion(null);
  };

  return (
    <div className="explorer" id="question-breakdown">
      <div className="explorer-header">
        <h3>{t.breakdownTitle}</h3>
        <div className="view-toggle" role="tablist" aria-label={t.breakdownTitle}>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'table'}
            className={`toggle-btn ${viewMode === 'table' ? 'active' : ''}`}
            onClick={() => setViewMode('table')}
          >
            {t.viewTable}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'grid'}
            className={`toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => setViewMode('grid')}
          >
            {t.viewGrid}
          </button>
        </div>
      </div>

      <div className="explorer-controls">
        <div className="filter-pills" role="group" aria-label={t.breakdownTitle}>
          {filterTabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              className={`filter-pill ${tab.key} ${filter === tab.key ? 'active' : ''}`}
              onClick={() => onFilterChange(tab.key)}
            >
              <span>{tab.label}</span>
              <span className="pill-count">{tab.count}</span>
            </button>
          ))}
        </div>

        <div className="search-wrap">
          <input
            type="text"
            inputMode="numeric"
            aria-label={t.searchPlaceholder}
            placeholder={t.searchPlaceholder}
            value={search}
            onChange={(e) => {
              const next = e.target.value.replace(/[^\d]/g, '').slice(0, 3);
              onSearchChange(next);
            }}
          />
          {search && (
            <button
              type="button"
              className="search-clear"
              aria-label={t.clearSearch}
              onClick={() => onSearchChange('')}
            >
              ×
            </button>
          )}
        </div>
      </div>

      <div className="explorer-meta">
        <span>
          {t.showingCount} <strong>{filtered.length}</strong> {t.ofCount}{' '}
          <strong>{questions.length}</strong>
        </span>
        {viewMode === 'grid' && <span>{t.gridHint}</span>}
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <p>{t.noMatches}</p>
          <button type="button" className="btn-secondary btn-sm" onClick={resetAll}>
            {t.resetFilters}
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        <>
          <div className="omr-grid">
            {filtered.map((q) => {
              const isSelected = selectedQuestion?.question === q.question;
              return (
                <button
                  key={q.question}
                  type="button"
                  className={`omr-cell ${q.status} ${isSelected ? 'selected' : ''}`}
                  onClick={() => setSelectedQuestion(isSelected ? null : q)}
                  aria-label={`Q${q.question}: ${q.status}`}
                >
                  {q.question}
                </button>
              );
            })}
          </div>

          {selectedQuestion && (
            <div className={`detail-drawer ${selectedQuestion.status}`} role="region" aria-live="polite">
              <div className="detail-info">
                <strong>Q{selectedQuestion.question}</strong>
                <span className={`status-badge ${selectedQuestion.status}`}>
                  {statusText(selectedQuestion.status)}
                </span>
                <span className="detail-pair">
                  {t.selectedLabel}: <b>{selectedQuestion.selected || t.notAnswered}</b>
                </span>
                <span className="detail-pair">
                  {t.correctLabel}: <b>{selectedQuestion.correct_answer}</b>
                </span>
              </div>
              <button
                type="button"
                className="detail-close"
                aria-label={t.closeDetail}
                onClick={() => setSelectedQuestion(null)}
              >
                ×
              </button>
            </div>
          )}
        </>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>{t.colQuestion}</th>
                <th>{t.colSelected}</th>
                <th>{t.colCorrect}</th>
                <th>{t.colStatus}</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((q) => (
                <tr key={q.question} className={`row-${q.status}`}>
                  <td className="q-num">#{q.question}</td>
                  <td>{q.selected || <span className="muted-dash">{t.notAnswered}</span>}</td>
                  <td className="correct-col">{q.correct_answer}</td>
                  <td>
                    <span className={`status-badge ${q.status}`}>{statusText(q.status)}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
