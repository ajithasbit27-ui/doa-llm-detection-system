import React from 'react';
import DetectionPage from './DetectionPage';

const Traditional = () => (
  <DetectionPage
    method="traditional"
    title="Traditional Detection Method"
    subtitle="Baseline ML and DL model evaluation without hyperparameter optimization. Useful for comparing against DOA-enhanced performance."
    accentColor="#0066ff"
    icon="⚙️"
  />
);

export default Traditional;
