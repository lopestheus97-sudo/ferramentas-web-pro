import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  Star,
  ShieldCheck,
  Truck,
  Zap,
  Weight,
  Cpu,
  PackageCheck,
  AlertCircle,
  HelpCircle
} from 'lucide-react';
import { Button } from '../../components/Button/Button';
import { Tooltip } from '../../components/Tooltip/Tooltip';
import { LoadingSpinner } from '../../components/LoadingSpinner/LoadingSpinner';
import { EmptyState } from '../../components/EmptyState/EmptyState';
import { useToast } from '../../context/ToastContext';
import { apiService } from '../../services/apiService';
import './ProductDetail.css';

export function ProductDetail() {
  const { id } = useParams(); // Hook obrigatório de navegação: useParams
  const navigate = useNavigate(); // Hook obrigatório de navegação: useNavigate
  const { addToast } = useToast();

  const [produto, setProduto] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Estados do simulador de frete
  const [cepInput, setCepInput] = useState('');
  const [isCalculatingFrete, setIsCalculatingFrete] = useState(false);
  const [freteResultado, setFreteResultado] = useState(null);
  const [freteErro, setFreteErro] = useState('');

  useEffect(() => {
    async function loadProduct() {
      try {
        setIsLoading(true);
        setError(null);
        const data = await apiService.getProdutoById(id);
        setProduto(data);
      } catch (err) {
        setError(err.message || 'Equipamento não encontrado no catálogo.');
      } finally {
        setIsLoading(false);
      }
    }
    loadProduct();
  }, [id]);

  // Máscara e manipulação de CEP automático (00000-000)
  const handleCepChange = (e) => {
    const raw = e.target.value.replace(/\D/g, '').slice(0, 8);
    const masked = raw.length > 5 ? `${raw.slice(0, 5)}-${raw.slice(5)}` : raw;
    setCepInput(masked);
    if (freteErro) setFreteErro('');
  };

  // Simulação de cálculo de frete
  const handleCalcularFrete = async (e) => {
    e.preventDefault();
    setFreteErro('');
    setFreteResultado(null);

    const cepLimpo = cepInput.replace(/\D/g, '');
    if (cepLimpo.length !== 8) {
      setFreteErro('Informe um CEP válido com 8 dígitos.');
      return;
    }

    try {
      setIsCalculatingFrete(true);
      const resultado = await apiService.simularFrete(cepLimpo);
      setFreteResultado(resultado);
      addToast('Cotação de frete calculada com sucesso!', 'success');
    } catch (err) {
      setFreteErro(err.message || 'Erro ao calcular frete para este CEP.');
      addToast('Erro na cotação de frete.', 'error');
    } finally {
      setIsCalculatingFrete(false);
    }
  };

  const handleBookingClick = () => {
    // Redireciona para o formulário de agendamento passando o ID do produto
    navigate(`/agendamento/${produto.id}`);
  };

  if (isLoading) {
    return (
      <div className="container product-detail-loading">
        <LoadingSpinner message="Buscando especificações técnicas da ferramenta..." />
      </div>
    );
  }

  if (error || !produto) {
    return (
      <div className="container product-detail-error">
        <EmptyState
          title="Equipamento Não Encontrado"
          description={`Não foi possível localizar o produto com o identificador ID #${id}.`}
          actionLabel="Voltar para o Catálogo"
          onAction={() => navigate('/produtos')}
          icon={<AlertCircle size={48} />}
        />
      </div>
    );
  }

  return (
    <div className="product-detail-page animate-fade-in">
      <div className="container">
        {/* Breadcrumb e Botão Voltar */}
        <div className="detail-top-nav">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/produtos')}
            icon={<ArrowLeft size={16} />}
          >
            Voltar para o Catálogo
          </Button>

          <nav className="detail-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Início</Link>
            <span>/</span>
            <Link to="/produtos">Catálogo</Link>
            <span>/</span>
            <span className="current">{produto.nome}</span>
          </nav>
        </div>

        {/* Grade Principal do Produto */}
        <div className="product-detail-grid">
          {/* Lado Esquerdo: Imagem e Destaques */}
          <div className="detail-gallery-box">
            <div className="detail-image-wrapper">
              <span className="detail-badge">{produto.categoria}</span>
              <img
                src={produto.imagem}
                alt={produto.nome}
                className="detail-main-img"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = '/imagens/home.png';
                }}
              />
            </div>

            <div className="detail-assurances">
              <div className="assurance-item">
                <ShieldCheck size={20} className="assurance-icon" />
                <div>
                  <strong>Garantia de Manutenção</strong>
                  <p>Substituição imediata em caso de falha técnica.</p>
                </div>
              </div>
              <div className="assurance-item">
                <PackageCheck size={20} className="assurance-icon" />
                <div>
                  <strong>Acompanha Acessórios</strong>
                  <p>Equipamento entregue em maleta com chaves de troca.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Lado Direito: Informações e Ações */}
          <div className="detail-info-box">
            <div className="detail-header">
              <span className="detail-brand">{produto.marca}</span>
              <div className="detail-rating">
                <Star size={16} className="star-icon" />
                <span className="rating-score">{produto.avaliacoes}</span>
                <span className="rating-num">({produto.numAvaliacoes} avaliações)</span>
              </div>
            </div>

            <h1 className="detail-title">{produto.nome}</h1>

            <p className="detail-description">{produto.descricao}</p>

            {/* Caixa de Preços */}
            <div className="detail-pricing-card">
              <div className="pricing-col">
                <div className="pricing-title">
                  <span>Valor de Locação</span>
                  <Tooltip content="Valor cobrado por dia de permanência da ferramenta">
                    <HelpCircle size={14} className="help-icon" />
                  </Tooltip>
                </div>
                <div className="rental-price-big">
                  <span className="currency">R$</span>
                  <span className="amount">{produto.precoDiaria.toFixed(2).replace('.', ',')}</span>
                  <span className="period">/ dia</span>
                </div>
                <span className="pricing-hint">Desconto progressivo para locações acima de 7 dias.</span>
              </div>

              <div className="pricing-col-divider" />

              <div className="pricing-col buy-col">
                <span className="pricing-title">Preço de Venda Nova</span>
                <div className="buy-price-val">
                  R$ {produto.preco.toFixed(2).replace('.', ',')}
                </div>
                <span className="stock-info">
                  Estoque local: <strong>{produto.estoque} unidades disponíveis</strong>
                </span>
              </div>
            </div>

            {/* Botão de Ação Primária */}
            <div className="detail-cta-actions">
              <Button
                variant="primary"
                size="lg"
                onClick={handleBookingClick}
                icon={<Calendar size={18} />}
                className="btn-block"
              >
                Agendar Locação Desta Ferramenta
              </Button>
            </div>

            {/* Especificações Técnicas */}
            <div className="detail-specs-section">
              <h3 className="specs-title">Ficha Técnica do Equipamento</h3>
              <div className="specs-grid">
                <div className="spec-card">
                  <Zap size={18} className="spec-icon" />
                  <div>
                    <span className="spec-label">Potência</span>
                    <span className="spec-value">{produto.potencia}</span>
                  </div>
                </div>

                <div className="spec-card">
                  <Cpu size={18} className="spec-icon" />
                  <div>
                    <span className="spec-label">Voltagem</span>
                    <span className="spec-value">{produto.voltagem}</span>
                  </div>
                </div>

                <div className="spec-card">
                  <Weight size={18} className="spec-icon" />
                  <div>
                    <span className="spec-label">Peso Aproximado</span>
                    <span className="spec-value">{produto.peso}</span>
                  </div>
                </div>

                <div className="spec-card">
                  <PackageCheck size={18} className="spec-icon" />
                  <div>
                    <span className="spec-label">Disponibilidade</span>
                    <span className="spec-value">{produto.estoque > 0 ? 'Em Estoque' : 'Esgotado'}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Simulador de Frete Integrado */}
            <div className="detail-frete-box">
              <div className="frete-header">
                <Truck size={18} className="frete-icon" />
                <div>
                  <h4>Simular Frete e Prazo de Entrega</h4>
                  <p>Consulte os prazos e valores para recebimento no seu endereço de obra.</p>
                </div>
              </div>

              <form className="frete-form" onSubmit={handleCalcularFrete}>
                <input
                  type="text"
                  placeholder="00000-000"
                  maxLength={9}
                  className="frete-input"
                  value={cepInput}
                  onChange={handleCepChange}
                />
                <Button
                  type="submit"
                  variant="secondary"
                  size="md"
                  isLoading={isCalculatingFrete}
                >
                  Calcular
                </Button>
              </form>

              {freteErro && (
                <p className="frete-error animate-fade-in">{freteErro}</p>
              )}

              {freteResultado && (
                <div className="frete-results animate-fade-in">
                  <span className="frete-results-title">
                    Opções para o CEP <strong>{freteResultado.cep}</strong>:
                  </span>
                  <div className="frete-options-list">
                    {freteResultado.opcoes.map((opcao) => (
                      <div key={opcao.tipo} className="frete-option-item">
                        <div className="frete-option-info">
                          <strong>{opcao.tipo}</strong>
                          <span>Prazo estimado: {opcao.prazo}</span>
                        </div>
                        <span className="frete-option-price">
                          R$ {opcao.valor.toFixed(2).replace('.', ',')}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
