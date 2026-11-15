import React, { useState } from 'react';
import { Search, X } from 'lucide-react';
import { Button } from '../Button/Button';
import './SearchBar.css';

/**
 * Componente Reutilizável de Campo de Busca
 * Suporta input de pesquisa, botão de busca, botão de limpar e submissão por formulário.
 */
export function SearchBar({
  placeholder = 'Buscar por nome, marca ou categoria...',
  initialValue = '',
  onSearch,
  onClear,
  size = 'md',
  className = ''
}) {
  const [searchTerm, setSearchTerm] = useState(initialValue);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(searchTerm.trim());
    }
  };

  const handleClear = () => {
    setSearchTerm('');
    if (onClear) {
      onClear();
    } else if (onSearch) {
      onSearch('');
    }
  };

  const handleChange = (e) => {
    const val = e.target.value;
    setSearchTerm(val);
  };

  return (
    <form className={`search-bar-form search-bar-${size} ${className}`} onSubmit={handleSubmit}>
      <div className="search-input-wrapper">
        <Search className="search-icon" size={18} />
        <input
          type="text"
          className="search-input"
          placeholder={placeholder}
          value={searchTerm}
          onChange={handleChange}
        />
        {searchTerm && (
          <button
            type="button"
            className="search-clear-btn"
            onClick={handleClear}
            title="Limpar pesquisa"
            aria-label="Limpar pesquisa"
          >
            <X size={16} />
          </button>
        )}
      </div>
      <Button type="submit" variant="primary" size={size} icon={<Search size={16} />}>
        Buscar
      </Button>
    </form>
  );
}
