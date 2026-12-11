import { useEffect, useState } from 'react';

export default function FeatureSlider({ feature, value, importance, onChange }) {
  const [draft, setDraft] = useState(String(value));

  useEffect(() => {
    setDraft(value.toFixed(1));
  }, [value]);

  const progress = ((value - feature.min) / (feature.max - feature.min)) * 100;

  const commitDraft = () => {
    const parsed = parseFloat(draft);
    if (Number.isNaN(parsed)) {
      setDraft(value.toFixed(1));
      return;
    }
    const clamped = Math.min(feature.max, Math.max(feature.min, parsed));
    const rounded = Math.round(clamped * 10) / 10;
    onChange(feature.key, rounded);
    setDraft(rounded.toFixed(1));
  };

  const handleInputChange = (event) => {
    const next = event.target.value;
    setDraft(next);
    const parsed = parseFloat(next);
    if (!Number.isNaN(parsed) && parsed >= feature.min && parsed <= feature.max) {
      onChange(feature.key, Math.round(parsed * 10) / 10);
    }
  };

  return (
    <div className="feature-row">
      <div className="feature-header">
        <div className="feature-label-group">
          <label htmlFor={feature.key} className="feature-label">
            {feature.label}
          </label>
          {typeof importance === 'number' && (
            <span className="feature-weight" title="Random Forest feature importance">
              {importance.toFixed(0)}% weight
            </span>
          )}
        </div>

        <div className="feature-input-wrap">
          <input
            type="number"
            inputMode="decimal"
            min={feature.min}
            max={feature.max}
            step={feature.step}
            value={draft}
            onChange={handleInputChange}
            onBlur={commitDraft}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                commitDraft();
                e.currentTarget.blur();
              }
            }}
            className="feature-number-input"
            aria-label={`${feature.label} in centimeters`}
          />
          <span className="feature-unit">{feature.unit}</span>
        </div>
      </div>

      <input
        id={feature.key}
        type="range"
        min={feature.min}
        max={feature.max}
        step={feature.step}
        value={value}
        onChange={(e) => onChange(feature.key, parseFloat(e.target.value))}
        className="feature-slider"
        style={{ '--progress': `${progress}%` }}
      />

      <div className="feature-bounds">
        <span>{feature.min.toFixed(1)} cm</span>
        <span>mean {feature.mean.toFixed(1)}</span>
        <span>{feature.max.toFixed(1)} cm</span>
      </div>
    </div>
  );
}
