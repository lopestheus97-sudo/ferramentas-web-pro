import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CalendarCheck,
  Calendar,
  User,
  Clock,
  Trash2,
  CheckCircle,
  AlertTriangle,
  ExternalLink,
  Plus
} from 'lucide-react';
import { SearchBar } from '../../components/SearchBar/SearchBar';
import { Button } from '../../components/Button/Button';
import { Modal } from '../../components/Modal/Modal';
import { Tooltip } from '../../components/Tooltip/Tooltip';
import { EmptyState } from '../../components/EmptyState/EmptyState';
import { LoadingSpinner } from '../../components/LoadingSpinner/LoadingSpinner';
import { useToast } from '../../context/ToastContext';
import { apiService } from '../../services/apiService';
import './MyBookings.css';

export function MyBookings() {
  const navigate = useNavigate();
  const { addToast } = useToast();

  const [agendamentos, setAgendamentos] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('TODOS');

  // Modal de cancelamento de agendamento
  const [bookingToCancel, setBookingToCancel] = useState(null);
  const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);
  const [isCanceling, setIsCanceling] = useState(false);

  // Carrega agendamentos
  const fetchAgendamentos = async () => {
    try {
      setIsLoading(true);
      const data = await apiService.getAgendamentos();
      setAgendamentos(data);
    } catch (err) {
      addToast('Erro ao carregar lista de agendamentos.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAgendamentos();
  }, []);

  // Filtros de busca e status
  const filteredBookings = useMemo(() => {
    return agendamentos.filter((a) => {
      const matchStatus =
        statusFilter === 'TODOS' || a.status.toUpperCase() === statusFilter.toUpperCase();

      const term = searchTerm.toLowerCase();
      const matchSearch =
        !searchTerm ||
        a.produtoNome.toLowerCase().includes(term) ||
        a.clienteNome.toLowerCase().includes(term) ||
        a.id.toLowerCase().includes(term);

      return matchStatus && matchSearch;
    });
  }, [agendamentos, statusFilter, searchTerm]);

  // Abertura do modal de cancelamento
  const handleOpenCancelModal = (booking) => {
    setBookingToCancel(booking);
    setIsCancelModalOpen(true);
  };

  // Confirmação do cancelamento
  const handleConfirmCancel = async () => {
    if (!bookingToCancel) return;
    try {
      setIsCanceling(true);
      await apiService.cancelarAgendamento(bookingToCancel.id);
      addToast(`Agendamento #${bookingToCancel.id} cancelado com sucesso.`, 'info');
      setIsCancelModalOpen(false);
      setBookingToCancel(null);
      // Atualiza lista
      await fetchAgendamentos();
    } catch (err) {
      addToast('Não foi possível cancelar o agendamento.', 'error');
    } finally {
      setIsCanceling(false);
    }
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'CONFIRMADO':
        return 'badge-success';
      case 'PENDENTE':
        return 'badge-warning';
      case 'CANCELADO':
        return 'badge-danger';
      default:
        return 'badge-outline';
    }
  };

  return (
    <div className="my-bookings-page animate-fade-in">
      <div className="container">
        {/* Cabeçalho */}
        <div className="my-bookings-header">
          <div>
            <span className="section-tag">Painel de Reservas</span>
            <h1 className="my-bookings-title">Minhas Locações e Agendamentos</h1>
            <p className="my-bookings-subtitle">
              Acompanhe o status das suas solicitações, datas de devolução e realize cancelamentos.
            </p>
          </div>

          <Button
            variant="primary"
            size="md"
            onClick={() => navigate('/agendamento')}
            icon={<Plus size={16} />}
          >
            Nova Locação
          </Button>
        </div>

        {/* Barra de Filtros e Busca */}
        <div className="bookings-controls">
          <div className="status-pills">
            {['TODOS', 'CONFIRMADO', 'PENDENTE', 'CANCELADO'].map((status) => (
              <button
                key={status}
                type="button"
                className={`status-pill ${statusFilter === status ? 'active' : ''}`}
                onClick={() => setStatusFilter(status)}
              >
                {status === 'TODOS' ? 'Todos os Status' : status}
              </button>
            ))}
          </div>

          <div className="bookings-search">
            <SearchBar
              placeholder="Buscar por código, ferramenta ou cliente..."
              initialValue={searchTerm}
              onSearch={(term) => setSearchTerm(term)}
              onClear={() => setSearchTerm('')}
            />
          </div>
        </div>

        {/* Listagem */}
        {isLoading ? (
          <LoadingSpinner message="Carregando histórico de reservas..." />
        ) : filteredBookings.length === 0 ? (
          <EmptyState
            title="Nenhum agendamento encontrado"
            description={
              searchTerm || statusFilter !== 'TODOS'
                ? 'Nenhum registro corresponde aos filtros selecionados.'
                : 'Você ainda não possui nenhuma reserva de ferramenta cadastrada.'
            }
            actionLabel="Realizar Primeiro Agendamento"
            onAction={() => navigate('/agendamento')}
            icon={<CalendarCheck size={48} />}
          />
        ) : (
          <div className="bookings-list">
            {filteredBookings.map((booking) => (
              <div key={booking.id} className="booking-card animate-fade-in">
                <div className="booking-card-media">
                  <img
                    src={booking.produtoImagem || '/imagens/furadeira.png'}
                    alt={booking.produtoNome}
                    className="booking-tool-img"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = '/imagens/home.png';
                    }}
                  />
                </div>

                <div className="booking-card-body">
                  <div className="booking-card-top">
                    <span className="booking-code">#{booking.id}</span>
                    <span className={`badge ${getStatusBadgeClass(booking.status)}`}>
                      {booking.status}
                    </span>
                  </div>

                  <h3 className="booking-tool-title">{booking.produtoNome}</h3>

                  <div className="booking-meta-grid">
                    <div className="meta-item">
                      <User size={15} className="meta-icon" />
                      <span>Locatário: <strong>{booking.clienteNome}</strong></span>
                    </div>

                    <div className="meta-item">
                      <Calendar size={15} className="meta-icon" />
                      <span>Período: <strong>{booking.dataInicio}</strong> até <strong>{booking.dataFim}</strong></span>
                    </div>

                    <div className="meta-item">
                      <Clock size={15} className="meta-icon" />
                      <span>Duração: <strong>{booking.dias} {booking.dias === 1 ? 'diária' : 'diárias'}</strong></span>
                    </div>

                    <div className="meta-item">
                      <span>Valor Total: <strong className="booking-price">R$ {booking.valorTotal?.toFixed(2).replace('.', ',')}</strong></span>
                    </div>
                  </div>
                </div>

                <div className="booking-card-actions">
                  <Tooltip content="Ver detalhes e especificações deste produto">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => navigate(`/produtos/${booking.produtoId}`)}
                      icon={<ExternalLink size={14} />}
                    >
                      Ver Ferramenta
                    </Button>
                  </Tooltip>

                  {booking.status !== 'CANCELADO' && (
                    <Tooltip content="Cancelar esta reserva de equipamento">
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => handleOpenCancelModal(booking)}
                        icon={<Trash2 size={14} />}
                      >
                        Cancelar
                      </Button>
                    </Tooltip>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Modal de Confirmação Crítica para Cancelamento */}
        <Modal
          isOpen={isCancelModalOpen}
          onClose={() => setIsCancelModalOpen(false)}
          title="Cancelar Agendamento"
          onConfirm={handleConfirmCancel}
          confirmText="Sim, Cancelar Reserva"
          confirmVariant="danger"
          cancelText="Não, Manter Reserva"
          isConfirmLoading={isCanceling}
          isCritical={true}
        >
          <div className="modal-cancel-body">
            <p>
              Tem certeza que deseja cancelar o agendamento{' '}
              <strong>#{bookingToCancel?.id}</strong> referente à ferramenta{' '}
              <strong>{bookingToCancel?.produtoNome}</strong>?
            </p>
            <p className="modal-cancel-warning">
              Esta ação liberará imediatamente a ferramenta para outros clientes no inventário.
            </p>
          </div>
        </Modal>
      </div>
    </div>
  );
}
