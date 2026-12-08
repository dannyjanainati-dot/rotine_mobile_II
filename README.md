# 📋 Rotine Mobile

Aplicativo mobile desenvolvido em *React Native (Expo)* para organização de atividades diárias, gerenciamento de prioridades e acompanhamento de tarefas pendentes e concluídas, integrado a uma API REST com autenticação JWT.

---

## 🚀 Funcionalidades Implementadas

- *Autenticação de Usuários:* Cadastro de novos usuários, login com e-mail e senha, persistência de sessão com token *JWT* via AsyncStorage e logout.
- *CRUD Completo de Tarefas:* Criação, listagem, edição, conclusão/reabertura e exclusão de tarefas diretamente no banco de dados.
- *Organização e Filtros:* Definição de prioridades (Alta, Média, Baixa), prazos (AAAA-MM-DD) e filtragem rápida entre tarefas Todas, Pendentes e Concluídas.
- *Tratamento de Estados:* Indicadores visuais de carregamento (ActivityIndicator) e tratamento amigável de erros de rede ou validação da API.
- *Interface Responsiva:* Telas estruturadas com Flexbox e componentes reutilizáveis (Botao, Cartao, Input).

---

## 🛠️ Tecnologias Utilizadas

- [React Native](https://reactnative.dev) & [Expo](https://expo.dev)
- [React Navigation](https://reactnavigation.org) (Native Stack)
- [Axios](https://axios-http.com) (Consumo de API REST e interceptors JWT)
- [AsyncStorage](https://github.io) (Armazenamento local do token)

---

## 📂 Estrutura de Pastas

text
rotine_mobile_ii/
├── components/         # Componentes reutilizáveis (Botao, Cartao, Input)
├── navigation/         # Configuração de rotas e verificação de sessão (AppNavigator)
├── screens/            # Telas da aplicação (Login, Cadastro, Home, NovaTarefa, Detalhes, Perfil)
├── services/           # Configuração do Axios e interceptor JWT (api.js)
├── App.js              # Ponto de entrada do aplicativo
└── package.json        # Dependências do projeto


---

## ⚙️ Como Executar o Projeto

### Pré-requisitos
- [Node.js](https://nodejs.org) instalado
- Aplicativo *Expo Go* instalado no celular Android/iOS (ou navegador web)
- Backend da API *Rotine* em execução na porta 3000

### Passo a passo

1. *Instale as dependências:*
   bash
   npm install
   

2. *Configure a URL da API:*
   Abra o arquivo services/api.js e ajuste o baseURL:
   - Para rodar no *navegador (Web)*: http://localhost:3000
   - Para rodar no *celular (Expo Go)*: utilize o link público gerado pelo encaminhamento da porta 3000 (ex: VS Code Ports / DevTunnels).

3. *Inicie o aplicativo:*
   - *No celular (modo túnel):*
     bash
        npx expo start --tunnel
     
     Escaneie o QR Code exibido no terminal utilizando o aplicativo *Expo Go*.

   - *No navegador (Web):*
     bash
        npx expo start --web