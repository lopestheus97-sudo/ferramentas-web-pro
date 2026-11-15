import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FileQuestion, Home, Package } from 'lucide-react';
import { Button } from '../../components/Button/Button';
import './NotFound.css';

/**
 * Página de Erro 404 - Not Found
 * Atende ao requisito do edital de tratamento para rotas inexistentes.
 * Utiliza useLocation para exibir o caminho acessado e useNavigate para retornar.
 */
export function NotFound() {
  const location = useLocation(); // Hook de navegação: useLocation
  const navigate = useNavigate(); // Hook de navegação: useNavigate

  return (
    <div className="notfound-page animate-fade-in">
      <div className="container notfound-container">
        <div className="notfound-icon-box">
          <FileQuestion size={64} className="notfound-icon" />
          <span className="notfound-code">404</span>
        </div>

        <h1 className="notfound-title">Página Não Encontrada</h1>

        <p className="notfound-description">
          A rota que você tentou acessar não existe ou foi movida:
        </p>

        <code className="notfound-path">{location.pathname}</code>

        <div className="notfound-actions">
          <Button
            variant="primary"
            size="md"
            onClick={() => navigate('/')}
            icon={<Home size={16} />}
          >
            Voltar para o Início
          </Button>

          <Button
            variant="secondary"
            size="md"
            onClick={() => navigate('/produtos')}
            icon={<Package size={16} />}
          >
            Ir para o Catálogo
          </Button>
        </div>
      </div>
    </div>
  );
}
