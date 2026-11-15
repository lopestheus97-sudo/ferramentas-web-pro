import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Zap, Wrench, Clock, ArrowRight, Sparkles, CalendarCheck } from 'lucide-react';
import { SearchBar } from '../../components/SearchBar/SearchBar';
import { ProductCard } from '../../components/Card/ProductCard';
import { Button } from '../../components/Button/Button';
import { LoadingSpinner, SkeletonCard } from '../../components/LoadingSpinner/LoadingSpinner';
import { apiService } from '../../services/apiService';
import './Home.css';

export function Home() {
  const navigate = useNavigate();
  const [destaques, setDestaques] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadFeatured() {
      try {
        setIsLoading(true);
        const produtos = await apiService.getProdutos();
        // Filtra os que tem destaque ou pega os 4 primeiros
        const featured = produtos.filter(p => p.destaque).slice(0, 4);
        setDestaques(featured);
      } catch (err) {
        console.error('Erro ao carregar destaques:', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadFeatured();
  }, []);

  const handleSearch = (term) => {
    if (term) {
      navigate(`/produtos?busca=${encodeURIComponent(term)}`);
    } else {
      navigate('/produtos');
    }
  };

  return (
    <div className="home-page animate-fade-in">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-container">
          <div className="hero-content">
            <div className="hero-badge">
              <Sparkles size={14} className="hero-badge-icon" />
              <span>Tecnologia & Potência para sua Obra</span>
            </div>

            <h1 className="hero-title">
              Locação e Gestão de <span className="highlight-text">Ferramentas Pro</span>
            </h1>

            <p className="hero-subtitle">
              Tenha acesso às melhores ferramentas elétricas, manuais e industriais sem a
              necessidade de compra. Agendamento simplificado, entrega rápida e manutenção garantida.
            </p>

            {/* Barra de Pesquisa Hero */}
            <div className="hero-search-box">
              <SearchBar
                placeholder="Ex: Furadeira, Serra Circular, Gedore, EPI..."
                onSearch={handleSearch}
                size="lg"
              />
            </div>

            {/* CTAs */}
            <div className="hero-actions">
              <Button
                variant="primary"
                size="lg"
                onClick={() => navigate('/produtos')}
                icon={<ArrowRight size={18} />}
              >
                Explorar Catálogo
              </Button>
              <Button
                variant="secondary"
                size="lg"
                onClick={() => navigate('/agendamento')}
                icon={<Clock size={18} />}
              >
                Agendar Agora
              </Button>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-card-featured">
              <div className="hero-card-badge">Top Recomendada</div>
              <img
                src="/imagens/furadeira.png"
                alt="Furadeira de Impacto Profissional"
                className="hero-card-img"
              />
              <div className="hero-card-info">
                <h3>Furadeira Bosch 750W</h3>
                <p>Diárias a partir de R$ 35,00</p>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => navigate('/produtos/1')}
                >
                  Ver Detalhes
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Destaques / Vantagens da Plataforma */}
      <section className="benefits-section">
        <div className="container">
          <div className="benefits-grid">
            <div className="benefit-card">
              <div className="benefit-icon"><Zap size={24} /></div>
              <h4>Economia Real</h4>
              <p>Reduza até 70% dos custos da sua obra alugando sob demanda por diária.</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon"><Shield size={24} /></div>
              <h4>100% Revisadas</h4>
              <p>Todas as máquinas passam por testes elétricos rigorosos antes da entrega.</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon"><Clock size={24} /></div>
              <h4>Reserva em 2 Minutos</h4>
              <p>Escolha o período, informe seus dados e receba a confirmação imediata.</p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon"><Wrench size={24} /></div>
              <h4>Suporte Especializado</h4>
              <p>Orientação técnica sobre o equipamento ideal para cada tipo de material.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Seção de Ferramentas em Destaque */}
      <section className="featured-section">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-tag">Catálogo Selecionado</span>
              <h2 className="section-title">Equipamentos em Destaque</h2>
            </div>
            <Button
              variant="outline"
              size="md"
              onClick={() => navigate('/produtos')}
              icon={<ArrowRight size={16} />}
            >
              Ver Todas ({isLoading ? '...' : '8+'})
            </Button>
          </div>

          {isLoading ? (
            <div className="products-grid">
              {[1, 2, 3, 4].map((n) => (
                <SkeletonCard key={n} />
              ))}
            </div>
          ) : (
            <div className="products-grid">
              {destaques.map((produto) => (
                <ProductCard key={produto.id} produto={produto} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Estatísticas / Números da Aplicação */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <span className="stat-number">500+</span>
              <span className="stat-label">Ferramentas no Catálogo</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">1.250+</span>
              <span className="stat-label">Locações Concluídas</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">99.4%</span>
              <span className="stat-label">Índice de Satisfação</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">24h</span>
              <span className="stat-label">Suporte e Atendimento</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final para Agendamento */}
      <section className="cta-banner-section">
        <div className="container">
          <div className="cta-banner-box">
            <div className="cta-content">
              <h2>Precisa de uma ferramenta específica para este final de semana?</h2>
              <p>Reserve agora online e garanta a disponibilidade da sua máquina com desconto exclusivo para primeira locação.</p>
            </div>
            <Button
              variant="primary"
              size="lg"
              onClick={() => navigate('/agendamento')}
              icon={<CalendarCheck size={18} />}
            >
              Iniciar Agendamento
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
