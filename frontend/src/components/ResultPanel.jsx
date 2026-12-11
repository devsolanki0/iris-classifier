import { SPECIES_META } from '../constants/iris';
import IrisIllustration from './IrisIllustration';

const SPECIES_ORDER = ['setosa', 'versicolor', 'virginica'];

export default function ResultPanel({ values, result, isLoading, error }) {
  if (error) {
    return (
      <div className="result-empty">
        <p className="result-empty-title">Prediction unavailable</p>
        <p className="result-empty-text">{error}</p>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="result-empty">
        <p className="result-empty-title">Ready to classify</p>
        <p className="result-empty-text">
          Adjust the flower measurements or pick a preset to see the model prediction.
        </p>
      </div>
    );
  }

  const speciesKey = result.predicted_species;
  const meta = SPECIES_META[speciesKey] || SPECIES_META.setosa;
  const probabilities = result.probabilities || {
    [speciesKey]: result.confidence,
  };

  return (
    <div className={`result-content ${isLoading ? 'is-updating' : ''}`}>
      <div className="result-hero">
        <IrisIllustration values={values} species={speciesKey} />

        <div className="result-summary">
          <div className="result-meta-row">
            <span className="result-kicker">Predicted Species</span>
            <span
              className="confidence-pill"
              style={{
                color: meta.accent,
                backgroundColor: meta.softBg,
                borderColor: meta.border,
              }}
            >
              {result.confidence.toFixed(1)}% confidence
            </span>
          </div>

          <h2 className="species-name">{meta.name}</h2>
          <p className="species-desc">{meta.summary}</p>
        </div>
      </div>

      <div className="prob-section">
        <div className="prob-header">
          <span>Class Probabilities</span>
          <span className="prob-sub">Random Forest</span>
        </div>

        <div className="prob-list">
          {SPECIES_ORDER.map((key) => {
            const itemMeta = SPECIES_META[key];
            const score = probabilities[key] ?? 0;
            const isWinner = key === speciesKey;

            return (
              <div key={key} className="prob-item">
                <div className="prob-label-row">
                  <span className={`prob-name ${isWinner ? 'is-winner' : ''}`}>
                    <span
                      className="prob-dot"
                      style={{ backgroundColor: itemMeta.accent }}
                    />
                    {itemMeta.shortName}
                  </span>
                  <span className={`prob-value ${isWinner ? 'is-winner' : ''}`}>
                    {score.toFixed(1)}%
                  </span>
                </div>

                <div className="prob-track">
                  <div
                    className="prob-fill"
                    style={{
                      width: `${Math.max(0, Math.min(100, score))}%`,
                      backgroundColor: itemMeta.accent,
                      opacity: isWinner ? 1 : 0.35,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
