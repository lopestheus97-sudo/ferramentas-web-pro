import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Star, Calendar, ArrowRight } from 'lucide-react';
import { Button } from '../Button/Button';
import { Tooltip } from '../Tooltip/Tooltip';
import './ProductCard.css';

/**
 * Componente Reutilizável de Card de Produto/Serviço
 * Exibe imagem, badges, avaliações, valores de diária e compra,
 * com botões integrados para visualização de detalhes e agendamento de locação.
 */
export function ProductCard({ produto, layout = 'grid' }) {
  const navigate = useNavigate();

  const handleDetailsClick = () => {
    navigate(`/produtos/${produto.id}`);
  };

  const handleBookingClick = () => {
    navigate(`/agendamento/${produto.id}`);
  };

  return (
    <div className={`product-card product-card-${layout} animate-fade-in`}>
      <div className="product-card-image-box">
        <span className="product-card-badge">{produto.categoria}</span>
        <img
          src={produto.imagem}
          alt={produto.nome}
          className="product-card-img"
          loading="lazy"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = '/imagens/home.png';
          }}
        />
        {produto.estoque <= 4 && (
          <span className="product-stock-alert">Poucas unidades!</span>
        )}
      </div>

      <div className="product-card-content">
        <div className="product-card-header">
          <span className="product-card-brand">{produto.marca}</span>
          <div className="product-card-rating">
            <Star size={14} className="star-icon" />
            <span>{produto.avaliacoes}</span>
            <span className="rating-count">({produto.numAvaliacoes})</span>
          </div>
        </div>

        <h3 className="product-card-title" onClick={handleDetailsClick} title={produto.nome}>
          {produto.nome}
        </h3>

        <p className="product-card-description">
          {produto.descricao}
        </p>

        <div className="product-card-pricing">
          <div className="price-item rental-price">
            <span className="price-label">Locação / Diária</span>
            <span className="price-value highlight">
              R$ {produto.precoDiaria?.toFixed(2).replace('.', ',')}
            </span>
          </div>

          <div className="price-item buy-price">
            <span className="price-label">Venda Nova</span>
            <span className="price-value">
              R$ {produto.preco?.toFixed(2).replace('.', ',')}
            </span>
          </div>
        </div>

        <div className="product-card-actions">
          <Tooltip content="Ver especificações completas e calcular frete" position="top">
            <Button
              variant="secondary"
              size="sm"
              onClick={handleDetailsClick}
              icon={<ArrowRight size={14} />}
            >
              Detalhes
            </Button>
          </Tooltip>

          <Tooltip content="Agendar reserva ou locação desta ferramenta" position="top">
            <Button
              variant="primary"
              size="sm"
              onClick={handleBookingClick}
              icon={<Calendar size={14} />}
            >
              Agendar
            </Button>
          </Tooltip>
        </div>
      </div>
    </div>
  );
}
