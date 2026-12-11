import { useCallback, useEffect, useRef, useState } from 'react';
import FeatureSlider from './components/FeatureSlider';
import ResultPanel from './components/ResultPanel';
import { DEFAULT_VALUES, FEATURES, SAMPLE_PRESETS } from './constants/iris';
import './App.css';

const API_BASE = import.meta.env.VITE_API_URL || '/api';

export default function App() {
  const [values, setValues] = useState(DEFAULT_VALUES);
  const [activePreset, setActivePreset] = useState('setosa');
  const [autoPredict, setAutoPredict] = useState(true);
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [apiStatus, setApiStatus] = useState('checking'); // 'checking' | 'online' | 'offline'
  const [error, setError] = useState('');
  const [metadata, setMetadata] = useState(null);

  const abortRef = useRef(null);

  const checkApi = useCallback(async () => {
    setApiStatus('checking');
    try {
      const response = await fetch(`${API_BASE}/metadata`);
      if (!response.ok) {
        throw new Error('Metadata request failed');
      }
      const data = await response.json();
      setMetadata(data);
      setApiStatus('online');
      setError('');
      return true;
    } catch {
      setApiStatus('offline');
      return false;
    }
  }, []);

  const runPrediction = useCallback(async (payload) => {
    if (abortRef.current) {
      abortRef.current.abort();
    }
    const controller = new AbortController();
    abortRef.current = controller;

    setIsLoading(true);
    try {
      const response = await fetch(`${API_BASE}/predict`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Prediction request failed');
      }

      setResult(data);
      setApiStatus('online');
      setError('');
    } catch (err) {
      if (err.name === 'AbortError') return;
      setApiStatus('offline');
      setError('Unable to reach the Flask API. Start it with "python app.py".');
    } finally {
      if (abortRef.current === controller) {
        setIsLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    let mounted = true;
    (async () => {
      const ok = await checkApi();
      if (mounted && ok) {
        runPrediction(DEFAULT_VALUES);
      }
    })();
    return () => {
      mounted = false;
      abortRef.current?.abort();
    };
  }, [checkApi, runPrediction]);

  useEffect(() => {
    if (!autoPredict) return;
    const timer = setTimeout(() => {
      runPrediction(values);
    }, 120);
    return () => clearTimeout(timer);
  }, [values, autoPredict, runPrediction]);

  const handleFeatureChange = (key, nextValue) => {
    setActivePreset('');
    setValues((prev) => ({
      ...prev,
      [key]: nextValue,
    }));
  };

  const handlePresetClick = (preset) => {
    setActivePreset(preset.id);
    setValues({ ...preset.values });
  };

  const handleRandomize = () => {
    setActivePreset('random');
    const randomized = {};
    for (const feature of FEATURES) {
      const raw = feature.min + Math.random() * (feature.max - feature.min);
      randomized[feature.key] = Math.round(raw * 10) / 10;
    }
    setValues(randomized);
  };

  const handleReconnect = async () => {
    const ok = await checkApi();
    if (ok) {
      runPrediction(values);
    }
  };

  return (
    <div className="page-shell">
      <div className="container">
        <header className="topbar">
          <div className="brand">
            <div className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" className="brand-icon">
                <path
                  d="M12 3C9.8 6.2 9.8 9.8 12 12C14.2 9.8 14.2 6.2 12 3Z"
                  fill="currentColor"
                  opacity="0.9"
                />
                <path
                  d="M20.5 14.5C17 14 14 15.8 12 18.5C15.5 19 18.5 17.2 20.5 14.5Z"
                  fill="currentColor"
                  opacity="0.5"
                />
                <path
                  d="M3.5 14.5C7 14 10 15.8 12 18.5C8.5 19 5.5 17.2 3.5 14.5Z"
                  fill="currentColor"
                  opacity="0.5"
                />
                <circle cx="12" cy="13.5" r="2" fill="currentColor" />
              </svg>
            </div>
            <div>
              <h1 className="brand-title">Iris Classifier</h1>
              <p className="brand-subtitle">
                Scikit-Learn · {metadata?.model_type || 'RandomForestClassifier'}
              </p>
            </div>
          </div>

          <div className="status-group">
            <span className={`status-pill is-${apiStatus}`}>
              <span className="status-dot" />
              {apiStatus === 'online'
                ? 'API Online'
                : apiStatus === 'checking'
                  ? 'Connecting...'
                  : 'API Offline'}
            </span>
            {apiStatus === 'offline' && (
              <button
                type="button"
                className="ghost-btn"
                onClick={handleReconnect}
              >
                Retry
              </button>
            )}
          </div>
        </header>

        {apiStatus === 'offline' && (
          <div className="offline-banner" role="alert">
            <span>
              Backend server is not reachable. Run <code>python app.py</code> in the
              project folder to enable live predictions.
            </span>
          </div>
        )}

        <main className="main-grid">
          <section className="card input-card" aria-label="Flower measurements">
            <div className="card-header">
              <div>
                <h2 className="card-title">Measurements</h2>
                <p className="card-subtitle">Adjust sepal and petal dimensions</p>
              </div>

              <div className="preset-bar" role="group" aria-label="Sample presets">
                {SAMPLE_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    className={`preset-chip ${
                      activePreset === preset.id ? 'is-active' : ''
                    }`}
                    onClick={() => handlePresetClick(preset)}
                  >
                    {preset.label}
                  </button>
                ))}
                <button
                  type="button"
                  className={`preset-chip ${
                    activePreset === 'random' ? 'is-active' : ''
                  }`}
                  onClick={handleRandomize}
                >
                  Random
                </button>
              </div>
            </div>

            <div className="sliders-stack">
              {FEATURES.map((feature) => (
                <FeatureSlider
                  key={feature.key}
                  feature={feature}
                  value={values[feature.key]}
                  importance={metadata?.feature_importance?.[feature.key]}
                  onChange={handleFeatureChange}
                />
              ))}
            </div>

            <div className="card-footer">
              <label className="toggle-label">
                <input
                  type="checkbox"
                  checked={autoPredict}
                  onChange={(e) => setAutoPredict(e.target.checked)}
                  className="toggle-input"
                />
                <span className="toggle-track" aria-hidden="true">
                  <span className="toggle-thumb" />
                </span>
                <span>Live prediction</span>
              </label>

              <button
                type="button"
                className="primary-btn"
                onClick={() => runPrediction(values)}
                disabled={isLoading}
              >
                {isLoading ? 'Classifying...' : 'Classify'}
              </button>
            </div>
          </section>

          <section className="card result-card" aria-label="Prediction output">
            <div className="card-header">
              <div>
                <h2 className="card-title">Prediction</h2>
                <p className="card-subtitle">Species &amp; confidence breakdown</p>
              </div>
            </div>

            <ResultPanel
              values={values}
              result={result}
              isLoading={isLoading}
              error={error}
            />
          </section>
        </main>
      </div>
    </div>
  );
}
