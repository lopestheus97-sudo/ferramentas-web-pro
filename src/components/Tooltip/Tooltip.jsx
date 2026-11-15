import React, { useState } from 'react';
import './Tooltip.css';

/**
 * Componente Reutilizável de Tooltip
 * Exibe dicas explicativas com posicionamento flexível ao passar o cursor ou focar.
 */
export function Tooltip({
  children,
  content,
  position = 'top', // 'top' | 'bottom' | 'left' | 'right'
  delay = 200,
  className = ''
}) {
  const [isVisible, setIsVisible] = useState(false);
  const [timeoutId, setTimeoutId] = useState(null);

  const showTooltip = () => {
    const id = setTimeout(() => {
      setIsVisible(true);
    }, delay);
    setTimeoutId(id);
  };

  const hideTooltip = () => {
    if (timeoutId) clearTimeout(timeoutId);
    setIsVisible(false);
  };

  if (!content) return children;

  return (
    <div
      className={`tooltip-wrapper ${className}`}
      onMouseEnter={showTooltip}
      onMouseLeave={hideTooltip}
      onFocus={showTooltip}
      onBlur={hideTooltip}
    >
      {children}
      {isVisible && (
        <div className={`tooltip-bubble tooltip-${position} animate-fade-in`} role="tooltip">
          {content}
          <div className="tooltip-arrow" />
        </div>
      )}
    </div>
  );
}
