/**
 * Serviço de API simulada para o MVP de Front-end Avançado.
 * Conforme requisito do edital:
 * "Devem ser simuladas as requisições a um servidor, isso é, ao invés de
 * realizar uma requisição, deve-se fazer a leitura de um JSON com o dado desejado."
 * 
 * Implementa delays realistas com Promise + setTimeout para exercitar
 * os estados de carregamento (loaders), sucesso e erro nos componentes React.
 */

import produtosIniciais from '../data/produtos.json';

const STORAGE_PRODUTOS_KEY = 'ferramentas_web_produtos';
const STORAGE_AGENDAMENTOS_KEY = 'ferramentas_web_agendamentos';

// Inicializa dados no localStorage para permitir persistência de adições e reservas
function initStorage() {
  if (!localStorage.getItem(STORAGE_PRODUTOS_KEY)) {
    localStorage.setItem(STORAGE_PRODUTOS_KEY, JSON.stringify(produtosIniciais));
  }

  if (!localStorage.getItem(STORAGE_AGENDAMENTOS_KEY)) {
    const agendamentosExemplo = [
      {
        id: 'AGD-1001',
        produtoId: 1,
        produtoNome: 'Furadeira de Impacto 750W',
        produtoImagem: '/imagens/furadeira.png',
        clienteNome: 'Carlos Eduardo Silva',
        clienteEmail: 'carlos.silva@email.com',
        clienteTelefone: '(11) 98765-4321',
        dataInicio: '2026-11-20',
        dataFim: '2026-11-23',
        dias: 3,
        valorDiaria: 35.00,
        valorTotal: 105.00,
        status: 'CONFIRMADO', // CONFIRMADO | PENDENTE | CANCELADO
        criadoEm: '2026-11-14T10:30:00Z'
      },
      {
        id: 'AGD-1002',
        produtoId: 3,
        produtoNome: 'Serra Circular de Bancada 1800W',
        produtoImagem: '/imagens/serra-circular.png',
        clienteNome: 'Mariana Fernandes',
        clienteEmail: 'mariana.f@email.com',
        clienteTelefone: '(21) 99887-1122',
        dataInicio: '2026-11-25',
        dataFim: '2026-11-27',
        dias: 2,
        valorDiaria: 85.00,
        valorTotal: 170.00,
        status: 'PENDENTE',
        criadoEm: '2026-11-14T14:15:00Z'
      }
    ];
    localStorage.setItem(STORAGE_AGENDAMENTOS_KEY, JSON.stringify(agendamentosExemplo));
  }
}

// Simula delay de rede (em milissegundos)
const delay = (ms = 450) => new Promise(resolve => setTimeout(resolve, ms));

export const apiService = {
  /**
   * Obtém a lista completa de produtos (simulação assíncrona)
   */
  async getProdutos() {
    initStorage();
    await delay(400);
    const data = localStorage.getItem(STORAGE_PRODUTOS_KEY);
    return JSON.parse(data || '[]');
  },

  /**
   * Obtém um produto específico pelo ID
   */
  async getProdutoById(id) {
    initStorage();
    await delay(350);
    const produtos = JSON.parse(localStorage.getItem(STORAGE_PRODUTOS_KEY) || '[]');
    const produto = produtos.find(p => String(p.id) === String(id));
    if (!produto) {
      throw new Error(`Produto com ID ${id} não foi encontrado.`);
    }
    return produto;
  },

  /**
   * Filtra produtos por busca de texto e categoria
   */
  async filtrarProdutos({ termo = '', categoria = 'TODAS' }) {
    initStorage();
    await delay(300);
    const produtos = JSON.parse(localStorage.getItem(STORAGE_PRODUTOS_KEY) || '[]');

    return produtos.filter(p => {
      const matchCategoria = categoria === 'TODAS' || p.categoria.toUpperCase() === categoria.toUpperCase();
      const matchTermo = !termo || 
        p.nome.toLowerCase().includes(termo.toLowerCase()) ||
        p.descricao.toLowerCase().includes(termo.toLowerCase()) ||
        p.marca.toLowerCase().includes(termo.toLowerCase());
      return matchCategoria && matchTermo;
    });
  },

  /**
   * Obtém lista de categorias únicas disponíveis
   */
  async getCategorias() {
    initStorage();
    await delay(200);
    const produtos = JSON.parse(localStorage.getItem(STORAGE_PRODUTOS_KEY) || '[]');
    const categorias = ['TODAS', ...new Set(produtos.map(p => p.categoria))];
    return categorias;
  },

  /**
   * Obtém a lista de agendamentos/reservas
   */
  async getAgendamentos() {
    initStorage();
    await delay(400);
    const data = localStorage.getItem(STORAGE_AGENDAMENTOS_KEY);
    return JSON.parse(data || '[]');
  },

  /**
   * Cria um novo agendamento de locação de ferramenta
   */
  async criarAgendamento(dadosAgendamento) {
    initStorage();
    await delay(600); // delay maior para simular processamento e feedback visual

    if (!dadosAgendamento.clienteNome || !dadosAgendamento.clienteEmail || !dadosAgendamento.dataInicio || !dadosAgendamento.dataFim) {
      throw new Error('Preencha todos os campos obrigatórios do agendamento.');
    }

    const agendamentos = JSON.parse(localStorage.getItem(STORAGE_AGENDAMENTOS_KEY) || '[]');
    const novoAgendamento = {
      ...dadosAgendamento,
      id: `AGD-${Math.floor(1000 + Math.random() * 9000)}`,
      status: 'CONFIRMADO',
      criadoEm: new Date().toISOString()
    };

    agendamentos.unshift(novoAgendamento);
    localStorage.setItem(STORAGE_AGENDAMENTOS_KEY, JSON.stringify(agendamentos));
    return novoAgendamento;
  },

  /**
   * Cancela um agendamento existente
   */
  async cancelarAgendamento(id) {
    initStorage();
    await delay(400);
    const agendamentos = JSON.parse(localStorage.getItem(STORAGE_AGENDAMENTOS_KEY) || '[]');
    const index = agendamentos.findIndex(a => String(a.id) === String(id));

    if (index === -1) {
      throw new Error('Agendamento não encontrado para cancelamento.');
    }

    agendamentos[index].status = 'CANCELADO';
    localStorage.setItem(STORAGE_AGENDAMENTOS_KEY, JSON.stringify(agendamentos));
    return agendamentos[index];
  },

  /**
   * Simulação de cálculo de frete por CEP (reutilizando a lógica do Ferramentas WEB)
   */
  async simularFrete(cep) {
    await delay(500);
    const limpo = cep.replace(/\D/g, '');
    if (limpo.length !== 8) {
      throw new Error('CEP inválido. O CEP deve conter 8 dígitos numéricos.');
    }

    // Regras simuladas com base no primeiro dígito do CEP
    const regiao = parseInt(limpo[0], 10);
    let valorPac = 22.90;
    let prazoPac = '4 a 6 dias úteis';
    let valorSedex = 44.50;
    let prazoSedex = '1 a 2 dias úteis';

    if (regiao === 0 || regiao === 1) { // SP Capital e Grande SP
      valorPac = 15.00;
      prazoPac = '2 a 3 dias úteis';
      valorSedex = 28.00;
      prazoSedex = 'Dia seguinte';
    } else if (regiao >= 2 && regiao <= 3) { // RJ, MG, ES
      valorPac = 24.50;
      prazoPac = '3 a 5 dias úteis';
      valorSedex = 48.00;
      prazoSedex = '2 dias úteis';
    } else if (regiao >= 4 && regiao <= 6) { // BA, SE, PE, AL, PB, RN, CE, PI, MA
      valorPac = 38.00;
      prazoPac = '6 a 9 dias úteis';
      valorSedex = 72.00;
      prazoSedex = '3 a 4 dias úteis';
    } else { // Sul, Centro-Oeste e Norte
      valorPac = 32.00;
      prazoPac = '5 a 8 dias úteis';
      valorSedex = 65.00;
      prazoSedex = '3 dias úteis';
    }

    return {
      cep: limpo,
      opcoes: [
        { tipo: 'PAC Econômico', valor: valorPac, prazo: prazoPac },
        { tipo: 'SEDEX Expresso', valor: valorSedex, prazo: prazoSedex }
      ]
    };
  }
};
