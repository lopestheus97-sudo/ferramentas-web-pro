import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Calendar,
  CheckCircle,
  User,
  Mail,
  Phone,
  ShieldCheck
} from 'lucide-react';
import { Button } from '../../components/Button/Button';
import { Modal } from '../../components/Modal/Modal';
import { Tooltip } from '../../components/Tooltip/Tooltip';
import { LoadingSpinner } from '../../components/LoadingSpinner/LoadingSpinner';
import { useToast } from '../../context/ToastContext';
import { apiService } from '../../services/apiService';
import './Booking.css';

export function Booking() {
  const { servicoId } = useParams(); // Hook de navegação: useParams
  const navigate = useNavigate(); // Hook de navegação: useNavigate
  const { addToast } = useToast();

  const [produtos, setProdutos] = useState([]);
  const [selectedProdutoId, setSelectedProdutoId] = useState(servicoId || '');
  const [isLoadingProdutos, setIsLoadingProdutos] = useState(true);

  // Campos do formulário
  const [formData, setFormData] = useState({
    clienteNome: '',
    clienteEmail: '',
    clienteTelefone: '',
    dataInicio: '',
    dataFim: '',
    observacoes: ''
  });

  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Carrega lista de ferramentas para o dropdown
  useEffect(() => {
    async function loadData() {
      try {
        setIsLoadingProdutos(true);
        const data = await apiService.getProdutos();
        setProdutos(data);

        // Se veio servicoId pela URL, seleciona
        if (servicoId) {
          setSelectedProdutoId(servicoId);
        } else if (data.length > 0) {
          setSelectedProdutoId(String(data[0].id));
        }
      } catch (err) {
        addToast('Erro ao carregar lista de ferramentas.', 'error');
      } finally {
        setIsLoadingProdutos(false);
      }
    }
    loadData();
  }, [servicoId, addToast]);

  // Ferramenta selecionada atualmente
  const selectedProduto = useMemo(() => {
    return produtos.find((p) => String(p.id) === String(selectedProdutoId)) || null;
  }, [produtos, selectedProdutoId]);

  // Cálculo de diárias e valor total
  const calculation = useMemo(() => {
    if (!formData.dataInicio || !formData.dataFim || !selectedProduto) {
      return { dias: 1, subtotal: 0, desconto: 0, total: 0 };
    }

    const start = new Date(formData.dataInicio);
    const end = new Date(formData.dataFim);
    const diffTime = end.getTime() - start.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    const dias = diffDays > 0 ? diffDays : 1;
    const subtotal = dias * selectedProduto.precoDiaria;
    // Desconto de 10% para locações de 7 dias ou mais
    const desconto = dias >= 7 ? subtotal * 0.1 : 0;
    const total = subtotal - desconto;

    return { dias, subtotal, desconto, total };
  }, [formData.dataInicio, formData.dataFim, selectedProduto]);

  // Função utilitária para máscara de telefone (11) 98765-4321
  const formatPhoneNumber = (value) => {
    const digits = value.replace(/\D/g, '').slice(0, 11);
    if (digits.length <= 2) return digits;
    if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    if (digits.length <= 10) return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7, 11)}`;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const finalValue = name === 'clienteTelefone' ? formatPhoneNumber(value) : value;
    setFormData((prev) => ({ ...prev, [name]: finalValue }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  // Validação do formulário
  const validateForm = () => {
    const errors = {};
    if (!formData.clienteNome.trim()) errors.clienteNome = 'Informe seu nome completo.';
    if (!formData.clienteEmail.trim()) {
      errors.clienteEmail = 'Informe seu e-mail.';
    } else if (!/\S+@\S+\.\S+/.test(formData.clienteEmail)) {
      errors.clienteEmail = 'Formato de e-mail inválido.';
    }
    if (!formData.clienteTelefone.trim()) errors.clienteTelefone = 'Informe seu telefone de contato.';
    if (!formData.dataInicio) errors.dataInicio = 'Selecione a data de retirada.';
    if (!formData.dataFim) errors.dataFim = 'Selecione a data de devolução.';

    if (formData.dataInicio && formData.dataFim) {
      if (new Date(formData.dataFim) < new Date(formData.dataInicio)) {
        errors.dataFim = 'A devolução não pode ser anterior à retirada.';
      }
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleOpenConfirmModal = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setIsModalOpen(true);
    } else {
      addToast('Por favor, corrija os erros no formulário antes de prosseguir.', 'warning');
    }
  };

  // Submissão final confirmada
  const handleConfirmBooking = async () => {
    try {
      setIsSubmitting(true);
      const payload = {
        produtoId: selectedProduto.id,
        produtoNome: selectedProduto.nome,
        produtoImagem: selectedProduto.imagem,
        clienteNome: formData.clienteNome,
        clienteEmail: formData.clienteEmail,
        clienteTelefone: formData.clienteTelefone,
        dataInicio: formData.dataInicio,
        dataFim: formData.dataFim,
        dias: calculation.dias,
        valorDiaria: selectedProduto.precoDiaria,
        valorTotal: calculation.total,
        observacoes: formData.observacoes
      };

      const novoAgendamento = await apiService.criarAgendamento(payload);

      setIsModalOpen(false);
      addToast(`Reserva #${novoAgendamento.id} (${payload.produtoNome}) confirmada com sucesso!`, 'success');

      // Redirecionamento programático via useNavigate
      navigate('/meus-agendamentos');
    } catch (err) {
      addToast(err.message || 'Erro ao realizar agendamento.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoadingProdutos) {
    return (
      <div className="container booking-loading">
        <LoadingSpinner message="Carregando opções de agendamento de equipamentos..." />
      </div>
    );
  }

  return (
    <div className="booking-page animate-fade-in">
      <div className="container">
        <div className="booking-header">
          <span className="section-tag">Locação Online</span>
          <h1 className="booking-title">Agendamento de Equipamento</h1>
          <p className="booking-subtitle">
            Selecione a ferramenta desejada, as datas de utilização e confirme sua reserva sem burocracia.
          </p>
        </div>

        <div className="booking-grid">
          {/* Formulário Principal */}
          <div className="booking-form-box">
            <form onSubmit={handleOpenConfirmModal} noValidate>
              {/* Passo 1: Escolha do Equipamento */}
              <div className="form-section">
                <h3 className="form-section-title">
                  <span className="step-num">1</span> Selecione a Ferramenta
                </h3>

                <div className="form-group">
                  <label htmlFor="produtoSelect" className="form-label">
                    Equipamento Disponível
                  </label>
                  <select
                    id="produtoSelect"
                    className="form-select"
                    value={selectedProdutoId}
                    onChange={(e) => setSelectedProdutoId(e.target.value)}
                  >
                    {produtos.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.nome} — R$ {p.precoDiaria.toFixed(2).replace('.', ',')} / diária ({p.categoria})
                      </option>
                    ))}
                  </select>
                </div>

                {selectedProduto && (
                  <div className="selected-tool-preview">
                    <img
                      src={selectedProduto.imagem}
                      alt={selectedProduto.nome}
                      className="preview-img"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = '/imagens/home.png';
                      }}
                    />
                    <div className="preview-info">
                      <span className="badge badge-primary">{selectedProduto.categoria}</span>
                      <h4>{selectedProduto.nome}</h4>
                      <p>{selectedProduto.marca} • Voltagem: {selectedProduto.voltagem}</p>
                      <span className="preview-price">
                        R$ {selectedProduto.precoDiaria.toFixed(2).replace('.', ',')} / dia
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Passo 2: Datas da Locação */}
              <div className="form-section">
                <h3 className="form-section-title">
                  <span className="step-num">2</span> Período da Locação
                </h3>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="dataInicio" className="form-label">
                      Data de Retirada
                    </label>
                    <input
                      type="date"
                      id="dataInicio"
                      name="dataInicio"
                      className={`form-input ${formErrors.dataInicio ? 'is-invalid' : ''}`}
                      value={formData.dataInicio}
                      onChange={handleChange}
                      min={new Date().toISOString().split('T')[0]}
                    />
                    {formErrors.dataInicio && (
                      <span className="error-msg">{formErrors.dataInicio}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="dataFim" className="form-label">
                      Data de Devolução
                    </label>
                    <input
                      type="date"
                      id="dataFim"
                      name="dataFim"
                      className={`form-input ${formErrors.dataFim ? 'is-invalid' : ''}`}
                      value={formData.dataFim}
                      onChange={handleChange}
                      min={formData.dataInicio || new Date().toISOString().split('T')[0]}
                    />
                    {formErrors.dataFim && (
                      <span className="error-msg">{formErrors.dataFim}</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Passo 3: Dados do Responsável */}
              <div className="form-section">
                <h3 className="form-section-title">
                  <span className="step-num">3</span> Dados do Locatário
                </h3>

                <div className="form-group">
                  <label htmlFor="clienteNome" className="form-label">
                    Nome Completo
                  </label>
                  <div className="input-with-icon">
                    <User size={18} className="input-icon" />
                    <input
                      type="text"
                      id="clienteNome"
                      name="clienteNome"
                      className={`form-input ${formErrors.clienteNome ? 'is-invalid' : ''}`}
                      placeholder="Ex: Matheus Lopes de Carvalho"
                      value={formData.clienteNome}
                      onChange={handleChange}
                    />
                  </div>
                  {formErrors.clienteNome && (
                    <span className="error-msg">{formErrors.clienteNome}</span>
                  )}
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="clienteEmail" className="form-label">
                      E-mail para Confirmação
                    </label>
                    <div className="input-with-icon">
                      <Mail size={18} className="input-icon" />
                      <input
                        type="email"
                        id="clienteEmail"
                        name="clienteEmail"
                        className={`form-input ${formErrors.clienteEmail ? 'is-invalid' : ''}`}
                        placeholder="seu.email@exemplo.com"
                        value={formData.clienteEmail}
                        onChange={handleChange}
                      />
                    </div>
                    {formErrors.clienteEmail && (
                      <span className="error-msg">{formErrors.clienteEmail}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="clienteTelefone" className="form-label">
                      Telefone / WhatsApp
                    </label>
                    <div className="input-with-icon">
                      <Phone size={18} className="input-icon" />
                      <input
                        type="tel"
                        id="clienteTelefone"
                        name="clienteTelefone"
                        className={`form-input ${formErrors.clienteTelefone ? 'is-invalid' : ''}`}
                        placeholder="(11) 98765-4321"
                        value={formData.clienteTelefone}
                        onChange={handleChange}
                      />
                    </div>
                    {formErrors.clienteTelefone && (
                      <span className="error-msg">{formErrors.clienteTelefone}</span>
                    )}
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="observacoes" className="form-label">
                    Observações de Entrega ou Obra (Opcional)
                  </label>
                  <textarea
                    id="observacoes"
                    name="observacoes"
                    rows={3}
                    className="form-textarea"
                    placeholder="Instruções adicionais, ponto de referência, etc."
                    value={formData.observacoes}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="booking-submit-area">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="btn-submit-booking"
                  icon={<Calendar size={18} />}
                >
                  Revisar e Confirmar Reserva
                </Button>
              </div>
            </form>
          </div>

          {/* Resumo Lateral de Valores */}
          <div className="booking-summary-box">
            <h3 className="summary-title">Resumo do Agendamento</h3>

            <div className="summary-rows">
              <div className="summary-row">
                <span className="summary-label">Equipamento:</span>
                <span className="summary-val">{selectedProduto?.nome || '—'}</span>
              </div>

              <div className="summary-row">
                <span className="summary-label">Diária base:</span>
                <span className="summary-val">
                  R$ {selectedProduto?.precoDiaria.toFixed(2).replace('.', ',')}
                </span>
              </div>

              <div className="summary-row">
                <span className="summary-label">Total de diárias:</span>
                <span className="summary-val">
                  {formData.dataInicio && formData.dataFim
                    ? `${calculation.dias} ${calculation.dias === 1 ? 'dia' : 'dias'}`
                    : 'A definir'}
                </span>
              </div>

              <div className="summary-row">
                <span className="summary-label">Subtotal:</span>
                <span className="summary-val">
                  R$ {calculation.subtotal.toFixed(2).replace('.', ',')}
                </span>
              </div>

              {calculation.desconto > 0 && (
                <div className="summary-row discount-row">
                  <span className="summary-label">Desconto (7+ dias):</span>
                  <span className="summary-val">
                    - R$ {calculation.desconto.toFixed(2).replace('.', ',')}
                  </span>
                </div>
              )}
            </div>

            <div className="summary-total-box">
              <span className="total-label">Total Estimado</span>
              <span className="total-amount">
                R$ {calculation.total.toFixed(2).replace('.', ',')}
              </span>
            </div>

            <div className="summary-benefits">
              <div className="benefit-line">
                <ShieldCheck size={16} className="benefit-check" />
                <span>Sem taxa de caução antecipada</span>
              </div>
              <div className="benefit-line">
                <CheckCircle size={16} className="benefit-check" />
                <span>Cancelamento grátis até 24h antes</span>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Reutilizável de Confirmação */}
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="Confirmar Agendamento de Locação"
          onConfirm={handleConfirmBooking}
          confirmText="Confirmar e Finalizar"
          confirmVariant="primary"
          cancelText="Voltar e Ajustar"
          isConfirmLoading={isSubmitting}
        >
          <div className="modal-confirm-content">
            <p>Por favor, confira os dados da sua reserva antes de confirmar:</p>
            <div className="confirm-data-list">
              <div><strong>Equipamento:</strong> {selectedProduto?.nome}</div>
              <div><strong>Locatário:</strong> {formData.clienteNome}</div>
              <div><strong>E-mail:</strong> {formData.clienteEmail}</div>
              <div><strong>Telefone:</strong> {formData.clienteTelefone}</div>
              <div><strong>Período:</strong> {formData.dataInicio} até {formData.dataFim} ({calculation.dias} dias)</div>
              <div><strong>Valor Total:</strong> R$ {calculation.total.toFixed(2).replace('.', ',')}</div>
            </div>
            <p className="confirm-note">
              Ao confirmar, a máquina será reservada no inventário do sistema.
            </p>
          </div>
        </Modal>
      </div>
    </div>
  );
}
