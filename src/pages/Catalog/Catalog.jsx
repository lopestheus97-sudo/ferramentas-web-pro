import React, { useState, useEffect, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { SlidersHorizontal, RefreshCw } from 'lucide-react';
import { SearchBar } from '../../components/SearchBar/SearchBar';
import { ProductCard } from '../../components/Card/ProductCard';
import { EmptyState } from '../../components/EmptyState/EmptyState';
import { SkeletonCard } from '../../components/LoadingSpinner/LoadingSpinner';
import { Button } from '../../components/Button/Button';
import { apiService } from '../../services/apiService';
import './Catalog.css';

export function Catalog() {
  const location = useLocation(); // Hook obrigatório: useLocation
  const navigate = useNavigate(); // Hook obrigatório: useNavigate

  const [produtos, setProdutos] = useState([]);
  const [categorias, setCategorias] = useState(['TODAS']);
  const [isLoading, setIsLoading] = useState(true);
  const [sortBy, setSortBy] = useState('relevancia'); // relevancia | menor-preco | maior-preco | avaliacao | nome

  // Extrai query params da URL via useLocation
  const searchParams = useMemo(() => new URLSearchParams(location.search), [location.search]);
  const currentSearchTerm = searchParams.get('busca') || '';
  const currentCategory = searchParams.get('categoria') || 'TODAS';

  // Carrega produtos e categorias
  useEffect(() => {
    async function fetchData() {
      try {
        setIsLoading(true);
        const [listaProdutos, listaCategorias] = await Promise.all([
          apiService.getProdutos(),
          apiService.getCategorias()
        ]);
        setProdutos(listaProdutos);
        setCategorias(listaCategorias);
      } catch (err) {
        console.error('Erro ao carregar catálogo:', err);
      } finally {
        setIsLoading(false);
      }
    }
    fetchData();
  }, []);

  // Manipulação de busca
  const handleSearch = (term) => {
    const params = new URLSearchParams(location.search);
    if (term) {
      params.set('busca', term);
    } else {
      params.delete('busca');
    }
    navigate(`/produtos?${params.toString()}`);
  };

  // Manipulação de categoria
  const handleCategoryChange = (cat) => {
    const params = new URLSearchParams(location.search);
    if (cat === 'TODAS') {
      params.delete('categoria');
    } else {
      params.set('categoria', cat);
    }
    navigate(`/produtos?${params.toString()}`);
  };

  // Limpeza de todos os filtros
  const handleResetFilters = () => {
    navigate('/produtos');
  };

  // Filtragem e ordenação dinâmica com useMemo
  const filteredAndSortedProducts = useMemo(() => {
    let result = [...produtos];

    // Filtro por categoria
    if (currentCategory && currentCategory !== 'TODAS') {
      result = result.filter(
        (p) => p.categoria.toUpperCase() === currentCategory.toUpperCase()
      );
    }

    // Filtro por texto
    if (currentSearchTerm) {
      const term = currentSearchTerm.toLowerCase();
      result = result.filter(
        (p) =>
          p.nome.toLowerCase().includes(term) ||
          p.descricao.toLowerCase().includes(term) ||
          p.marca.toLowerCase().includes(term)
      );
    }

    // Ordenação
    if (sortBy === 'menor-preco') {
      result.sort((a, b) => a.precoDiaria - b.precoDiaria);
    } else if (sortBy === 'maior-preco') {
      result.sort((a, b) => b.precoDiaria - a.precoDiaria);
    } else if (sortBy === 'avaliacao') {
      result.sort((a, b) => b.avaliacoes - a.avaliacoes);
    } else if (sortBy === 'nome') {
      result.sort((a, b) => a.nome.localeCompare(b.nome));
    }

    return result;
  }, [produtos, currentCategory, currentSearchTerm, sortBy]);

  return (
    <div className="catalog-page animate-fade-in">
      <div className="container">
        {/* Cabeçalho do Catálogo */}
        <div className="catalog-header">
          <div>
            <span className="section-tag">Inventário Atualizado</span>
            <h1 className="catalog-title">Catálogo Completo de Ferramentas</h1>
            <p className="catalog-subtitle">
              Equipamentos profissionais prontos para pronta entrega ou retirada imediata.
            </p>
          </div>

          <div className="catalog-search-area">
            <SearchBar
              initialValue={currentSearchTerm}
              onSearch={handleSearch}
              placeholder="Pesquisar ferramentas, marcas ou códigos..."
            />
          </div>
        </div>

        {/* Barra de Filtros e Categorias */}
        <div className="catalog-controls">
          <div className="categories-pill-list">
            {categorias.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`category-pill ${currentCategory.toUpperCase() === cat.toUpperCase() ? 'active' : ''}`}
                onClick={() => handleCategoryChange(cat)}
              >
                {cat === 'TODAS' ? 'Todas as Categorias' : cat}
              </button>
            ))}
          </div>

          {/* Ordenação */}
          <div className="sort-wrapper">
            <label htmlFor="sortSelect" className="sort-label">
              <SlidersHorizontal size={14} /> Ordenar por:
            </label>
            <select
              id="sortSelect"
              className="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="relevancia">Relevância / Destaques</option>
              <option value="menor-preco">Menor Valor de Diária</option>
              <option value="maior-preco">Maior Valor de Diária</option>
              <option value="avaliacao">Melhor Avaliação</option>
              <option value="nome">Nome (A - Z)</option>
            </select>
          </div>
        </div>

        {/* Resumo de resultados ativos */}
        <div className="catalog-meta-info">
          <span>
            Exibindo <strong>{filteredAndSortedProducts.length}</strong> de {produtos.length} ferramentas
            {currentCategory !== 'TODAS' && ` na categoria "${currentCategory}"`}
            {currentSearchTerm && ` para a busca "${currentSearchTerm}"`}
          </span>

          {(currentCategory !== 'TODAS' || currentSearchTerm) && (
            <button className="reset-filter-btn" onClick={handleResetFilters}>
              <RefreshCw size={13} /> Limpar filtros
            </button>
          )}
        </div>

        {/* Lista de Produtos ou Estado Vazio */}
        {isLoading ? (
          <div className="products-grid">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <SkeletonCard key={n} />
            ))}
          </div>
        ) : filteredAndSortedProducts.length === 0 ? (
          <EmptyState
            title="Nenhuma ferramenta encontrada"
            description={`Não encontramos nenhum equipamento com o termo "${currentSearchTerm || currentCategory}". Tente ajustar os filtros.`}
            actionLabel="Limpar Todos os Filtros"
            onAction={handleResetFilters}
          />
        ) : (
          <div className="products-grid">
            {filteredAndSortedProducts.map((produto) => (
              <ProductCard key={produto.id} produto={produto} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
