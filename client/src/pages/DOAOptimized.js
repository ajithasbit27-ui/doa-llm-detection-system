import React from 'react';
import DetectionPage from './DetectionPage';

const DOAOptimized = () => (
  <DetectionPage
    method="doa"
    title="DOA Optimized Detection Method"
    subtitle="Desert Optimization Algorithm tunes model hyperparameters for maximum accuracy. Consistently outperforms traditional methods across all model types."
    accentColor="#7c3aed"
    icon="✦"
  />
);

export default DOAOptimized;
