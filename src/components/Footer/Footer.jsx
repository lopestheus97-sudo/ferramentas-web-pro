import React from 'react';
import { Link } from 'react-router-dom';
import { Wrench, Shield, Clock } from 'lucide-react';
import './Footer.css';

export function Footer() {
  return (
    <footer className="app-footer">
      <div className="container footer-container">
        <div className="footer-grid">
          {/* Coluna 1: Sobre */}
          <div className="footer-col">
            <div className="footer-logo">
              <div className="footer-logo-icon">
                <Wrench size={18} />
              </div>
              <span className="footer-logo-title">FERRAMENTAS <strong>WEB</strong></span>
            </div>
            <p className="footer-desc">
              Plataforma avançada em React para consulta de catálogo, especificações técnicas
              e agendamento de locação de ferramentas elétricas, manuais e industriais.
            </p>
            <div className="footer-badges">
              <span className="badge badge-outline"><Shield size={12} /> 100% Revisadas</span>
              <span className="badge badge-outline"><Clock size={12} /> Agendamento Rápido</span>
            </div>
          </div>

          {/* Coluna 2: Navegação */}
          <div className="footer-col">
            <h4 className="footer-col-title">Navegação</h4>
            <ul className="footer-links">
              <li><Link to="/">Página Inicial</Link></li>
              <li><Link to="/produtos">Catálogo Completo</Link></li>
              <li><Link to="/agendamento">Agendar Locação</Link></li>
              <li><Link to="/meus-agendamentos">Minhas Reservas</Link></li>
            </ul>
          </div>

          {/* Coluna 3: Categorias */}
          <div className="footer-col">
            <h4 className="footer-col-title">Categorias</h4>
            <ul className="footer-links">
              <li><Link to="/produtos?categoria=Elétricas">Ferramentas Elétricas</Link></li>
              <li><Link to="/produtos?categoria=Manuais">Ferramentas Manuais</Link></li>
              <li><Link to="/produtos?categoria=EPI">Equipamentos de Proteção (EPI)</Link></li>
              <li><Link to="/produtos?categoria=Medição">Instrumentos de Medição</Link></li>
            </ul>
          </div>

          {/* Coluna 4: Informações do MVP */}
          <div className="footer-col">
            <h4 className="footer-col-title">MVP Acadêmico</h4>
            <p className="footer-mvp-info">
              Desenvolvimento Front-end Avançado com React, Hooks, Componentização e React Router.
            </p>
            <p className="footer-sim-note">
              * Todas as operações de dados são simuladas a partir de JSON e persistidas localmente.
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Ferramentas WEB PRO. Todos os direitos reservados.</p>
          <p className="footer-author">
            Construído para o <strong>MVP Front-end Avançado</strong>
          </p>
        </div>
      </div>
    </footer>
  );
}
