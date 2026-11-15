# Ferramentas WEB PRO — Plataforma de Locação de Ferramentas

Aplicação web desenvolvida como MVP da disciplina **Desenvolvimento Front-end Avançado**, da pós-graduação em Full Stack da PUC-Rio.

O Ferramentas WEB PRO é uma plataforma para consulta e locação de ferramentas e equipamentos profissionais. A aplicação permite explorar um catálogo de produtos, consultar informações técnicas, simular valores de locação e gerenciar reservas.

O projeto foi desenvolvido utilizando React, Vite e React Router DOM, aplicando conceitos de componentização, reutilização de componentes, gerenciamento de estados, navegação entre páginas e simulação de requisições por meio de arquivos JSON.

## 1. Objetivo do projeto

O objetivo do Ferramentas WEB PRO é facilitar o acesso a ferramentas profissionais por meio de uma plataforma de locação.

Em vez de adquirir equipamentos que podem ser utilizados ocasionalmente, o usuário pode consultar as ferramentas disponíveis e realizar simulações de locação conforme o período desejado.

**Principais funcionalidades:**

- Consulta e navegação pelo catálogo de ferramentas.
- Pesquisa, filtragem e ordenação de produtos.
- Visualização de informações e especificações dos equipamentos.
- Simulação de valores de locação por período.
- Simulação de frete a partir do CEP.
- Agendamento e gerenciamento de reservas.
- Cancelamento de reservas.
- Feedbacks visuais para as ações realizadas.

## 2. Tecnologias utilizadas

| Tecnologia | Aplicação no projeto |
|---|---|
| React 18 | Construção da interface por componentes e gerenciamento de estados. |
| JavaScript | Implementação das funcionalidades e regras de negócio. |
| Vite | Ambiente de desenvolvimento e ferramenta de build. |
| React Router DOM | Gerenciamento das rotas e navegação entre páginas. |
| Node.js | Ambiente necessário para execução das ferramentas de desenvolvimento. |
| Lucide React | Biblioteca de ícones da interface. |
| CSS3 | Estilização, responsividade, animações e organização dos elementos. |
| JSON | Armazenamento dos dados utilizados na simulação das requisições. |
| LocalStorage | Persistência local das informações das reservas. |

## 3. Instalação e execução

### Pré-requisitos

- Node.js instalado (versão 18 ou superior).
- npm.
- Editor de código de sua preferência.

Para verificar a instalação:

```bash
node -v
npm -v
```

### Instalação

Clone o repositório:

```bash
git clone https://github.com/lopestheus97-sudo/mvp-frontend-avancado.git
```

Acesse o diretório do projeto:

```bash
cd mvp-frontend-avancado
```

Instale as dependências:

```bash
npm install
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Após a inicialização, acesse o endereço apresentado no terminal. Por padrão, o Vite utiliza:

```text
http://localhost:5173
```

### Build de produção

Para gerar a versão de produção:

```bash
npm run build
```

Para visualizar a versão gerada localmente:

```bash
npm run preview
```

## 4. Estrutura e componentização

A aplicação foi organizada utilizando os princípios de componentização do React, dividindo a interface em páginas e componentes menores, reutilizáveis e com responsabilidades específicas.

A aplicação possui as seguintes páginas:

| Página | Descrição |
|---|---|
| Home | Página inicial com apresentação da plataforma e ferramentas em destaque. |
| Catalog | Catálogo de produtos com pesquisa, filtros e ordenação. |
| ProductDetail | Informações e especificações do equipamento selecionado. |
| Booking | Formulário para simulação e agendamento de locação. |
| MyBookings | Painel para consulta e gerenciamento das reservas. |
| NotFound | Página de erro para endereços inexistentes (404). |

### Principais componentes reutilizáveis

Entre os componentes desenvolvidos, destacam-se:

**1. Button**

Componente de botão reutilizável, com diferentes variantes visuais, estados de carregamento, desabilitação e suporte a ícones.

**2. SearchBar**

Campo de pesquisa com ícone, botão de busca e opção para limpar o conteúdo. Utilizado em diferentes áreas da aplicação.

**3. ProductCard**

Componente responsável pela apresentação dos equipamentos no catálogo e nas áreas de destaque, reunindo imagem, informações do produto, valores e ações de navegação.

**4. Modal**

Componente de diálogo utilizado para confirmações e ações que exigem interação do usuário, como confirmações de agendamento e cancelamento.

Além desses, a aplicação conta com componentes como Tooltip, EmptyState, LoadingSpinner, SkeletonCard, Navbar e Footer, contribuindo para a padronização visual e reutilização de elementos.

## 5. Gerenciamento de estados, props e Hooks

O React é utilizado para controlar os estados da interface e permitir a atualização dinâmica dos componentes conforme as interações do usuário.

Entre os recursos utilizados estão:

- **useState:** gerenciamento de estados locais, formulários, filtros e indicadores de carregamento.
- **useEffect:** execução de operações relacionadas ao ciclo de vida dos componentes, como carregamento de dados.
- **useMemo:** otimização de cálculos e processamento de informações derivadas.
- **useCallback:** memorização de funções utilizadas em operações e interações.
- **useContext:** compartilhamento de informações e notificações entre componentes.
- **Custom Hooks:** encapsulamento de funcionalidades reutilizáveis, como o gerenciamento de notificações por meio do useToast.

As propriedades (props) permitem que os componentes recebam informações e comportamentos de seus componentes superiores, favorecendo a reutilização e a comunicação entre as partes da aplicação.

## 6. Navegação com React Router DOM

A navegação entre as páginas é implementada utilizando React Router DOM, permitindo o acesso às diferentes funcionalidades sem a necessidade de recarregar integralmente a aplicação.

Para atender aos requisitos do MVP, são utilizados três hooks de navegação:

**useNavigate**

Permite realizar navegação programática entre páginas.

Exemplos:
- Redirecionamento após a confirmação de um agendamento.
- Acesso aos detalhes de um produto.
- Retorno à página inicial a partir da página 404.

**useParams**

Permite capturar parâmetros dinâmicos presentes na URL.

Exemplo:

```text
/produtos/:id
```

O identificador é utilizado para localizar o equipamento correspondente e apresentar seus detalhes.

**useLocation**

Permite acessar informações da localização atual do usuário na aplicação.

É utilizado para:
- Identificar a rota atual e destacar o item correspondente no menu.
- Consultar informações da URL.
- Identificar e apresentar o endereço solicitado em páginas de erro.

### Tratamento de rotas inexistentes — 404

A aplicação possui uma rota coringa para identificar endereços não cadastrados.

Quando o usuário acessa uma URL inexistente, é apresentada a página NotFound, com informações sobre o endereço solicitado e opções para retornar à navegação.

## 7. Simulação de requisições e gerenciamento de dados

Conforme solicitado no edital, as requisições ao servidor são simuladas por meio da leitura de dados estruturados em JSON, sem a necessidade de implementar uma API ou realizar requisições a um servidor externo.

Os dados dos equipamentos estão organizados em:

```text
src/data/produtos.json
```

A camada de serviços, implementada em:

```text
src/services/apiService.js
```

é responsável por centralizar as operações de leitura dos dados e simular o comportamento assíncrono de requisições, utilizando Promises e atrasos controlados.

Essa abordagem permite trabalhar com estados de carregamento, atualização da interface e apresentação de feedbacks durante as operações.

As reservas também utilizam o LocalStorage para manter os dados armazenados localmente durante a utilização da aplicação.

## 8. Usabilidade e experiência do usuário (UX)

A interface foi desenvolvida considerando a clareza da navegação, a facilidade de utilização e o retorno visual das ações realizadas.

Entre os recursos implementados estão:

- **Feedbacks visuais:** notificações de sucesso, erro, aviso e informação por meio de mensagens Toast.
- **Indicadores de carregamento:** spinners e skeletons durante operações de leitura e carregamento de dados.
- **Tooltips:** explicações adicionais em botões e elementos informativos.
- **Estados vazios:** mensagens contextuais quando uma pesquisa não encontra resultados ou quando não existem reservas cadastradas.
- **Modais de confirmação:** confirmação de operações importantes antes de sua execução.
- **Responsividade:** adaptação da interface para diferentes resoluções, incluindo desktop, tablet e dispositivos móveis.

## 9. Organização de pastas

A estrutura do projeto segue uma organização modular, separando páginas, componentes, serviços, dados e estilos.

```text
mvp-frontend-avancado/
├── public/
│   ├── favicon.ico
│   └── imagens/
├── src/
│   ├── components/
│   │   ├── Button/
│   │   ├── Card/
│   │   ├── EmptyState/
│   │   ├── Footer/
│   │   ├── LoadingSpinner/
│   │   ├── Modal/
│   │   ├── Navbar/
│   │   ├── SearchBar/
│   │   └── Tooltip/
│   ├── context/
│   │   └── ToastContext.jsx
│   ├── data/
│   │   └── produtos.json
│   ├── pages/
│   │   ├── Booking/
│   │   ├── Catalog/
│   │   ├── Home/
│   │   ├── MyBookings/
│   │   ├── NotFound/
│   │   └── ProductDetail/
│   ├── services/
│   │   └── apiService.js
│   ├── styles/
│   │   └── index.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 10. Considerações finais

O Ferramentas WEB PRO foi desenvolvido como um MVP com o propósito de aplicar, na prática, os conceitos de desenvolvimento Front-end Avançado abordados na pós-graduação em Full Stack da PUC-Rio.

O projeto explora a construção de interfaces com React, a componentização, a reutilização de elementos, o gerenciamento de estados, a navegação entre páginas, a simulação de dados via JSON e os princípios de usabilidade e responsividade.

A solução busca demonstrar como diferentes recursos do ecossistema React podem ser combinados para construir uma aplicação web organizada, interativa e funcional.

---

**Projeto desenvolvido para a disciplina de Desenvolvimento Front-end Avançado — PUC-Rio.**