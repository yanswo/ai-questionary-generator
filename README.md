# Gerador de Provas com IA 🤖📝

![Capa do Projeto](httpsd://i.imgur.com/your-image-link.png) 
## 📄 Sobre o Projeto

O **Gerador de Provas com IA** é uma aplicação web full-stack desenvolvida para auxiliar educadores na criação de provas e questionários de forma rápida e inteligente. Através de uma interface de chatbot, o professor pode descrever o tema e os requisitos da prova, e a Inteligência Artificial do Google (Gemini) gera o conteúdo em segundos, disponibilizando um arquivo PDF pronto para impressão.

Este projeto foi construído para demonstrar a integração de uma stack moderna (Node.js/Next.js) com APIs de IA generativa, resolvendo um problema prático do dia a dia de professores.

---

## ✨ Funcionalidades

* **Interface de Chatbot:** Interação simples e intuitiva para gerar as provas.
* **Integração com Google Gemini:** Utiliza o poder dos modelos de linguagem da Google para gerar conteúdo educacional de alta qualidade.
* **Geração de PDF:** Cria e disponibiliza um arquivo PDF com a prova gerada, pronto para ser baixado e impresso.
* **API Segura e Escalável:** Backend robusto construído com Node.js e Express.

---

## 🛠️ Tecnologias Utilizadas

Este projeto é um monorepo com duas partes principais:

#### **Backend**
* **Node.js:** Ambiente de execução JavaScript.
* **Express.js:** Framework para a criação da API.
* **TypeScript:** Superset do JavaScript que adiciona tipagem estática.
* **Google Gemini API (`@google/generative-ai`):** Para a geração de conteúdo por IA.
* **PDF-Lib:** Para a criação dos documentos PDF.
* **TS-Node & ESM:** Para rodar o código TypeScript diretamente em um ambiente de Módulos ES.

#### **Frontend**
* **Next.js:** Framework React para construção da interface.
* **React:** Biblioteca para a criação de componentes de UI.
* **TypeScript:** Para um frontend mais robusto e seguro.
* **Axios:** Cliente HTTP para a comunicação com o backend.
* **Tailwind CSS:** Framework de CSS para estilização rápida.

---

## 🚀 Começando

Siga os passos abaixo para executar o projeto em sua máquina local.

### Pré-requisitos

* **Node.js** (versão 18.x ou superior)
* **npm** ou **yarn**
* Uma **Chave de API do Google Gemini**, que pode ser obtida no [Google AI Studio](https://aistudio.google.com/app/apikey).

### Instalação

1.  Clone o repositório:
    ```bash
    git clone [https://github.com/seu-usuario/seu-repositorio.git](https://github.com/seu-usuario/seu-repositorio.git)
    cd seu-repositorio
    ```

2.  Instale as dependências do Backend:
    ```bash
    cd backend
    npm install
    ```

3.  Instale as dependências do Frontend:
    ```bash
    cd ../frontend
    npm install
    ```

### Configuração

A única configuração necessária é a sua chave de API do Gemini.

1.  Na pasta `/backend`, crie um arquivo chamado `.env`.
2.  Dentro deste arquivo, adicione a seguinte linha, substituindo pelo valor da sua chave:
    ```
    GEMINI_API_KEY="SUA_CHAVE_DE_API_DO_GOOGLE_AQUI"
    ```

---

## 🏃‍♀️ Executando o Projeto

Você precisará de **dois terminais** abertos para rodar o backend e o frontend simultaneamente.

1.  **Terminal 1 (Backend):**
    ```bash
    # Navegue até a pasta do backend
    cd backend
    # Inicie o servidor
    npm run dev
    ```
    *O servidor backend estará rodando em `http://localhost:3001`.*

2.  **Terminal 2 (Frontend):**
    ```bash
    # Navegue até a pasta do frontend
    cd frontend
    # Inicie a aplicação
    npm run dev
    ```
    *A aplicação estará disponível no seu navegador em `http://localhost:3000`.*

---
