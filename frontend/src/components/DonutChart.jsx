import React, { useState } from 'react';

const SEGMENTS = [
  { key: 'correct', color: '#148058', track: '#e3f4ec' },
  { key: 'incorrect', color: '#dc5454', track: '#fdecec' },
  { key: 'unattempted', color: '#9aa8b4', track: '#eef2f5' },
];

export default function DonutChart({ counts, total, activeFilter, onSelectFilter, t }) {
  const [hovered, setHovered] = useState(null);

  const size = 168;
  const strokeWidth = 22;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  let cumulative = 0;
  const arcs = SEGMENTS.map((seg) => {
    const value = counts[seg.key] || 0;
    const fraction = total > 0 ? value / total : 0;
    const dashLength = fraction * circumference;
    const dashOffset = -cumulative * circumference;
    cumulative += fraction;
    return {
      ...seg,
      value,
      percent: total > 0 ? Math.round((value / total) * 100) : 0,
      dashArray: `${dashLength} ${circumference}`,
      dashOffset,
    };
  });

  const focusedKey =
    hovered || (activeFilter && activeFilter !== 'all' ? activeFilter : null);
  const focusedArc = arcs.find((a) => a.key === focusedKey);

  const labels = {
    correct: t.filterCorrect,
    incorrect: t.filterIncorrect,
    unattempted: t.filterUnattempted,
  };

  const handleToggle = (key) => {
    onSelectFilter(activeFilter === key ? 'all' : key);
  };

  return (
    <div className="donut-card">
      <div className="donut-visual">
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          role="img"
          aria-label={`${t.chartTitle}: ${counts.correct} ${t.filterCorrect}, ${counts.incorrect} ${t.filterIncorrect}, ${counts.unattempted} ${t.filterUnattempted}`}
        >
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#ebf1ed"
            strokeWidth={strokeWidth}
          />
          <g transform={`rotate(-90 ${size / 2} ${size / 2})`}>
            {arcs.map((arc) => {
              if (arc.value === 0) return null;
              const isActive = focusedKey === arc.key;
              const isDimmed = focusedKey && focusedKey !== arc.key;
              return (
                <circle
                  key={arc.key}
                  cx={size / 2}
                  cy={size / 2}
                  r={radius}
                  fill="none"
                  stroke={arc.color}
                  strokeWidth={isActive ? strokeWidth + 5 : strokeWidth}
                  strokeDasharray={arc.dashArray}
                  strokeDashoffset={arc.dashOffset}
                  opacity={isDimmed ? 0.35 : 1}
                  className="donut-segment"
                  onMouseEnter={() => setHovered(arc.key)}
                  onMouseLeave={() => setHovered(null)}
                  onClick={() => handleToggle(arc.key)}
                />
              );
            })}
          </g>
        </svg>

        <div className="donut-center" aria-live="polite">
          <strong>{focusedArc ? focusedArc.value : total}</strong>
          <span>{focusedArc ? `${labels[focusedArc.key]} (${focusedArc.percent}%)` : t.chartCenterAll}</span>
        </div>
      </div>

      <div className="donut-legend">
        {arcs.map((arc) => {
          const isSelected = activeFilter === arc.key;
          return (
            <button
              key={arc.key}
              type="button"
              className={`legend-item ${isSelected ? 'active' : ''}`}
              onMouseEnter={() => setHovered(arc.key)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => handleToggle(arc.key)}
            >
              <span className="legend-dot" style={{ backgroundColor: arc.color }} />
              <span className="legend-name">{labels[arc.key]}</span>
              <span className="legend-val">
                {arc.value} <small>({arc.percent}%)</small>
              </span>
            </button>
          );
        })}
        <small className="legend-hint">{t.chartHint}</small>
      </div>
    </div>
  );
}
