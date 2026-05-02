import React from 'react';
import './ResultCard.css';

const ResultCard = ({ result }) => {
  if (!result) return null;

  const isAI = result.result === 'AI Generated';

  return (
    <div className={`result-card ${isAI ? 'result-ai' : 'result-human'} fade-in`}>
      <div className="result-header">
        <span className="result-icon">{isAI ? '🤖' : '✍️'}</span>
        <div>
          <div className="result-label">Detection Result</div>
          <div className={`result-verdict ${isAI ? 'verdict-ai' : 'verdict-human'}`}>
            {result.result}
          </div>
        </div>
      </div>

      <div className="result-stats">
        <div className="stat">
          <span className="stat-label">Accuracy</span>
          <span className="stat-value accent-cyan">{result.accuracy}%</span>
        </div>
        <div className="stat">
          <span className="stat-label">Model</span>
          <span className="stat-value">{result.modelName}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Type</span>
          <span className="stat-value">{result.modelType}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Content</span>
          <span className="stat-value">{result.contentType}</span>
        </div>
      </div>

      <div className="result-bar-container">
        <div className="result-bar-label">
          <span>Confidence</span>
          <span>{result.accuracy}%</span>
        </div>
        <div className="result-bar-track">
          <div
            className={`result-bar-fill ${isAI ? 'bar-ai' : 'bar-human'}`}
            style={{ width: `${result.accuracy}%` }}
          />
        </div>
      </div>

      <div className="result-timestamp">
        Analyzed at {new Date(result.timestamp).toLocaleTimeString()}
      </div>
    </div>
  );
};

export default ResultCard;
