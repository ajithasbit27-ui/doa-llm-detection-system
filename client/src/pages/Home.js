import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Home.css';

const FeatureCard = ({ icon, title, description, children }) => (
  <div className="feature-card">
    <div className="feature-icon">{icon}</div>
    <h3 className="feature-title">{title}</h3>
    <p className="feature-desc">{description}</p>
    {children}
  </div>
);

const Home = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const mlModels = ['SVM', 'LR', 'KNN', 'RF', 'GNB'];
  const dlModels = ['GRU', 'LSTM', 'BiLSTM', 'BiGRU', 'TextCNN', 'BERT'];

  return (
    <div className="home-page">
      <div className="grid-bg" />

      <section className="hero-section">
        <div className="hero-badge">
          <span className="badge-dot" />
          <span>Research Platform v2.0</span>
        </div>

        <h1 className="hero-title">
          DOA-Enhanced Hybrid Framework
          <br />
          <span className="title-accent">for Detecting LLM Generated</span>
          <br />
          Content in Educational Tasks
        </h1>

        <p className="hero-subtitle">
          Welcome back, <strong>{user?.name}</strong>. Choose a detection method to analyze content
          and classify it as AI-generated or human-written using state-of-the-art ML/DL models.
        </p>

        <div className="hero-actions">
          <button
            className="method-btn btn-traditional"
            onClick={() => navigate('/traditional')}
          >
            <span className="method-btn-icon">⚙️</span>
            <div>
              <div className="method-btn-title">Traditional Method</div>
              <div className="method-btn-sub">Baseline ML & DL Models</div>
            </div>
            <span className="method-btn-arrow">→</span>
          </button>

          <button
            className="method-btn btn-doa"
            onClick={() => navigate('/doa')}
          >
            <span className="method-btn-icon">✦</span>
            <div>
              <div className="method-btn-title">DOA Optimized Method</div>
              <div className="method-btn-sub">Desert Optimization Algorithm</div>
            </div>
            <span className="method-btn-arrow">→</span>
          </button>
        </div>
      </section>

      <section className="stats-row">
        {[
          { label: 'ML Models', value: '5' },
          { label: 'DL Models', value: '6' },
          { label: 'Content Types', value: '3' },
          { label: 'DOA Boost', value: '~12%' },
        ].map(s => (
          <div key={s.label} className="stat-pill">
            <span className="stat-pill-value">{s.value}</span>
            <span className="stat-pill-label">{s.label}</span>
          </div>
        ))}
      </section>

      <section className="features-grid">
        <FeatureCard
          icon="🤖"
          title="Machine Learning Models"
          description="Classical ML models for fast, interpretable detection."
        >
          <div className="model-chips">
            {mlModels.map(m => <span key={m} className="chip chip-ml">{m}</span>)}
          </div>
        </FeatureCard>

        <FeatureCard
          icon="🧠"
          title="Deep Learning Models"
          description="Neural architectures with superior sequence understanding."
        >
          <div className="model-chips">
            {dlModels.map(m => <span key={m} className="chip chip-dl">{m}</span>)}
          </div>
        </FeatureCard>

        <FeatureCard
          icon="📄"
          title="Content Types"
          description="Detect AI-generation across multiple academic content formats."
        >
          <div className="model-chips">
            {['Article', 'Code', 'Paraphrase'].map(c => (
              <span key={c} className="chip chip-content">{c}</span>
            ))}
          </div>
        </FeatureCard>

        <FeatureCard
          icon="✦"
          title="DOA Optimization"
          description="Desert Optimization Algorithm fine-tunes model hyperparameters for higher accuracy vs traditional baselines."
        />
      </section>
    </div>
  );
};

export default Home;
