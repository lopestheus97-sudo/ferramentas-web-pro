import React from 'react';
import './LoadingSpinner.css';

/**
 * Componente Reutilizável de Indicador de Carregamento
 * Exibe spinner com texto explicativo e suporte a modo tela cheia ou inline.
 */
export function LoadingSpinner({
  message = 'Carregando dados da aplicação...',
  fullScreen = false,
  size = 'md' // 'sm' | 'md' | 'lg'
}) {
  return (
    <div className={`loading-wrapper ${fullScreen ? 'loading-fullscreen' : ''} animate-fade-in`}>
      <div className={`spinner-circle spinner-${size}`} />
      {message && <p className="loading-message">{message}</p>}
    </div>
  );
}

/**
 * Skeleton Loader para simulação de cards enquanto os dados JSON são lidos
 */
export function SkeletonCard() {
  return (
    <div className="skeleton-card">
      <div className="skeleton skeleton-image" />
      <div className="skeleton-content">
        <div className="skeleton skeleton-badge" />
        <div className="skeleton skeleton-title" />
        <div className="skeleton skeleton-text" />
        <div className="skeleton skeleton-price" />
        <div className="skeleton-actions">
          <div className="skeleton skeleton-btn" />
          <div className="skeleton skeleton-btn" />
        </div>
      </div>
    </div>
  );
}
