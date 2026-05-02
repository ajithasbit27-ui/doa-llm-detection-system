import React, { useState } from 'react';
import useApi from '../hooks/useApi';
import ResultCard from '../components/ResultCard';
import './DetectionPage.css';

const ML_MODELS = ['SVM', 'LR', 'KNN', 'RF', 'GNB'];
const DL_MODELS = ['GRU', 'LSTM', 'BiLSTM', 'BiGRU', 'TextCNN', 'BERT'];
const CONTENT_TYPES = ['Article', 'Code', 'Paraphrase'];

const DetectionPage = ({ method, title, subtitle, accentColor, icon }) => {
  const [form, setForm] = useState({
    contentType: 'Article',
    modelType: 'ML',
    modelName: 'SVM',
    content: ''
  });
  const [result, setResult] = useState(null);
  const [formError, setFormError] = useState('');
  const { post, loading } = useApi();

  const currentModels = form.modelType === 'ML' ? ML_MODELS : DL_MODELS;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormError('');
    setForm(prev => {
      const updated = { ...prev, [name]: value };
      // Reset model name when model type changes
      if (name === 'modelType') {
        updated.modelName = value === 'ML' ? ML_MODELS[0] : DL_MODELS[0];
      }
      return updated;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    if (!form.content.trim()) return setFormError('Please enter content to analyze.');
    if (form.content.trim().length < 10) return setFormError('Content must be at least 10 characters.');

    try {
      const data = await post('/predict', { ...form, method });
      setResult(data);
    } catch (err) {
      setFormError(err.message);
    }
  };

  return (
    <div className="detection-page">
      <div className="grid-bg" />

      <div className="detection-container">
        {/* Header */}
        <div className="detection-header fade-in">
          <div className="detection-badge" style={{ borderColor: `${accentColor}44`, color: accentColor }}>
            <span>{icon}</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              {method === 'traditional' ? 'Traditional Method' : 'DOA Optimized Method'}
            </span>
          </div>
          <h1 className="detection-title">{title}</h1>
          <p className="detection-subtitle">{subtitle}</p>
        </div>

        <div className="detection-grid">
          {/* Form */}
          <div className="card detection-form-card fade-in">
            <h2 className="form-section-title">Configure Analysis</h2>

            <form onSubmit={handleSubmit}>
              {formError && <div className="alert alert-error">{formError}</div>}

              {/* Content Type */}
              <div className="form-group">
                <label className="form-label">Content Type</label>
                <div className="radio-group">
                  {CONTENT_TYPES.map(ct => (
                    <label key={ct} className={`radio-option ${form.contentType === ct ? 'selected' : ''}`}>
                      <input
                        type="radio"
                        name="contentType"
                        value={ct}
                        checked={form.contentType === ct}
                        onChange={handleChange}
                      />
                      {ct}
                    </label>
                  ))}
                </div>
              </div>

              {/* Model Type */}
              <div className="form-group">
                <label className="form-label">Model Category</label>
                <div className="radio-group">
                  {['ML', 'DL'].map(mt => (
                    <label key={mt} className={`radio-option ${form.modelType === mt ? 'selected' : ''}`}>
                      <input
                        type="radio"
                        name="modelType"
                        value={mt}
                        checked={form.modelType === mt}
                        onChange={handleChange}
                      />
                      {mt === 'ML' ? '⚡ Machine Learning' : '🧠 Deep Learning'}
                    </label>
                  ))}
                </div>
              </div>

              {/* Model Name */}
              <div className="form-group">
                <label className="form-label">Select Model</label>
                <div className="model-grid">
                  {currentModels.map(m => (
                    <label key={m} className={`model-option ${form.modelName === m ? 'selected' : ''}`}>
                      <input
                        type="radio"
                        name="modelName"
                        value={m}
                        checked={form.modelName === m}
                        onChange={handleChange}
                      />
                      {m}
                    </label>
                  ))}
                </div>
              </div>

              {/* Content Input */}
              <div className="form-group">
                <label className="form-label">Content to Analyze</label>
                <textarea
                  name="content"
                  className="form-textarea"
                  placeholder={`Paste your ${form.contentType.toLowerCase()} here for analysis...`}
                  value={form.content}
                  onChange={handleChange}
                  rows={6}
                />
                <span className="char-count">{form.content.length} chars</span>
              </div>

              <button
                type="submit"
                className="btn-primary submit-btn"
                disabled={loading}
                style={{ background: method === 'doa' ? 'linear-gradient(135deg, #7c3aed, #a855f7)' : undefined }}
              >
                {loading ? (
                  <><span className="spinner" /> &nbsp;Analyzing...</>
                ) : (
                  <>{icon} Run {method === 'doa' ? 'DOA Optimized' : 'Traditional'} Detection</>
                )}
              </button>
            </form>
          </div>

          {/* Result Panel */}
          <div className="detection-result-panel">
            {result ? (
              <ResultCard result={result} />
            ) : (
              <div className="result-placeholder">
                <div className="placeholder-icon">🔍</div>
                <div className="placeholder-title">Awaiting Analysis</div>
                <div className="placeholder-text">
                  Configure your model and enter content, then run the detector to see results here.
                </div>

                <div className="model-info-card">
                  <div className="model-info-title">Current Configuration</div>
                  <div className="model-info-row">
                    <span>Method</span>
                    <span style={{ color: method === 'doa' ? '#a855f7' : 'var(--accent-blue)' }}>
                      {method === 'doa' ? 'DOA Optimized' : 'Traditional'}
                    </span>
                  </div>
                  <div className="model-info-row">
                    <span>Content Type</span>
                    <span>{form.contentType}</span>
                  </div>
                  <div className="model-info-row">
                    <span>Model</span>
                    <span>{form.modelName} ({form.modelType})</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetectionPage;
