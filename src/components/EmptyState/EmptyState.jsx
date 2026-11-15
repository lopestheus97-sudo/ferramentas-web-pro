import React from 'react';
import { PackageSearch } from 'lucide-react';
import { Button } from '../Button/Button';
import './EmptyState.css';

/**
 * Componente Reutilizável de Estado Vazio e Mensagem Condicional
 * Exibido quando buscas não retornam resultados ou quando listas estão vazias.
 */
export function EmptyState({
  title = 'Nenhum resultado encontrado',
  description = 'Tente ajustar os filtros ou pesquisar por outro termo.',
  icon = <PackageSearch size={48} />,
  actionLabel = null,
  onAction = null,
  className = ''
}) {
  return (
    <div className={`empty-state-container animate-fade-in ${className}`}>
      <div className="empty-state-icon-wrapper">
        {icon}
      </div>
      <h3 className="empty-state-title">{title}</h3>
      <p className="empty-state-description">{description}</p>
      {actionLabel && onAction && (
        <Button variant="primary" onClick={onAction} className="empty-state-action">
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
