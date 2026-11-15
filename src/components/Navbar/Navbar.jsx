import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Wrench, Home, Package, Calendar, CalendarCheck, Menu, X, PlusCircle } from 'lucide-react';
import { Button } from '../Button/Button';
import './Navbar.css';

/**
 * Componente Reutilizável de Header / Navegação
 * Utiliza o hook useLocation para ler a rota atual e destacar o link ativo,
 * além de useNavigate para navegações rápidas e menu mobile responsivo.
 */
export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeBookingsCount, setActiveBookingsCount] = useState(0);
  const location = useLocation(); // Hook obrigatório 1 de navegação
  const navigate = useNavigate(); // Hook obrigatório 2 de navegação

  // Atualiza contador de agendamentos ativos
  useEffect(() => {
    const updateCount = () => {
      try {
        const stored = JSON.parse(localStorage.getItem('ferramentas_web_agendamentos') || '[]');
        const count = stored.filter(a => a.status !== 'CANCELADO').length;
        setActiveBookingsCount(count);
      } catch (e) {
        setActiveBookingsCount(0);
      }
    };

    updateCount();
    // Atualiza a cada troca de rota
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const navItems = [
    { path: '/', label: 'Início', icon: <Home size={18} /> },
    { path: '/produtos', label: 'Catálogo de Ferramentas', icon: <Package size={18} /> },
    { path: '/agendamento', label: 'Nova Locação', icon: <Calendar size={18} /> },
    {
      path: '/meus-agendamentos',
      label: 'Minhas Reservas',
      icon: <CalendarCheck size={18} />,
      badge: activeBookingsCount > 0 ? activeBookingsCount : null
    }
  ];

  const isActive = (path) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <header className="navbar-header">
      <div className="navbar-container">
        {/* Logotipo da Aplicação */}
        <Link to="/" className="navbar-logo" title="Ir para a página inicial">
          <div className="navbar-logo-icon">
            <Wrench size={22} />
          </div>
          <div className="navbar-logo-text">
            <span className="logo-title">FERRAMENTAS</span>
            <span className="logo-accent">WEB PRO</span>
          </div>
        </Link>

        {/* Menu de Navegação Desktop */}
        <nav className="navbar-desktop-nav" aria-label="Navegação principal">
          <ul className="navbar-links">
            {navItems.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`navbar-link ${isActive(item.path) ? 'active' : ''}`}
                >
                  <span className="nav-icon">{item.icon}</span>
                  <span className="nav-label">{item.label}</span>
                  {item.badge && (
                    <span className="nav-badge" title={`${item.badge} reservas ativas`}>
                      {item.badge}
                    </span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Ação Rápida no Header */}
        <div className="navbar-actions">
          <Button
            variant="primary"
            size="sm"
            onClick={() => navigate('/agendamento')}
            icon={<PlusCircle size={16} />}
            className="navbar-action-btn"
          >
            Alugar Agora
          </Button>

          {/* Botão Hambúrguer Mobile */}
          <button
            type="button"
            className="mobile-toggle-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Menu Mobile Retrátil */}
      {isMobileMenuOpen && (
        <div className="mobile-menu-dropdown animate-fade-in">
          <ul className="mobile-nav-links">
            {navItems.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`mobile-nav-link ${isActive(item.path) ? 'active' : ''}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <span className="nav-icon">{item.icon}</span>
                  <span className="nav-label">{item.label}</span>
                  {item.badge && (
                    <span className="nav-badge mobile-badge">
                      {item.badge}
                    </span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
