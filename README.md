
# Painel de Gestão Centralizado - Arco-tools

![Screenshot do Painel de Gestão](https://github.com/user-attachments/assets/bd148ab5-d70b-4559-addb-df50db563fcd)

## 📖 Sobre o Projeto

O **Arco-tools** é um assistente de gestão centralizado, projetado para fornecer um acesso rápido e organizado a links, ferramentas, relatórios e outros recursos importantes. A plataforma organiza as informações por área de atuação (Recebimento, Qualidade, Inventário, etc.), permitindo que os usuários encontrem facilmente o que precisam.

Este projeto foi criado para otimizar o fluxo de trabalho da equipe, centralizando recursos que antes estavam dispersos em um único local de fácil acesso, com uma interface moderna e intuitiva.

## ✨ Funcionalidades

- **Navegação por Categorias:** Acesso rápido aos recursos através de uma barra lateral com categorias bem definidas e ícones representativos.
- **Busca Rápida:** Um campo de busca permite pesquisar em todo o acervo de ferramentas e relatórios para encontrar o que precisa instantaneamente.
- **Visualização Organizada:** Dentro de cada categoria, os recursos são divididos por sistema (SAS e SAE) para uma melhor organização e clareza.
- **Design Responsivo:** A interface se adapta a diferentes tamanhos de tela, funcionando bem em desktops e oferecendo uma boa experiência de navegação.
- **Tema Claro e Escuro (Light/Dark Mode):** Alterne entre os temas para uma experiência de visualização mais confortável. A preferência do usuário é salva no navegador.
- **Acesso Direto:** Links diretos para todas as ferramentas, planilhas e dashboards, abrindo-os em uma nova aba para não interromper a navegação.

## 🚀 Tecnologias Utilizadas

- **Frontend:**
  - **React:** Biblioteca para construção da interface de usuário.
  - **TypeScript:** Superset do JavaScript que adiciona tipagem estática.
  - **Tailwind CSS:** Framework CSS utility-first para estilização rápida e customizável.
- **Ícones:**
  - **Heroicons:** Biblioteca de ícones SVG de alta qualidade.
- **Hospedagem:**
  - O projeto é composto por arquivos estáticos e pode ser hospedado em qualquer serviço de páginas estáticas como GitHub Pages, Vercel, Netlify, ou em um ambiente corporativo.

## 🏁 Como Executar o Projeto Localmente

Este projeto não requer um processo de *build* complexo, pois utiliza `importmap` para carregar as dependências (React, etc.) diretamente no navegador a partir de uma CDN. Para executá-lo, você só precisa de um servidor web simples.

1.  **Clone o repositório:**
    ```bash
    git clone https://github.com/abner6542/Painel-Gest-o.git
    cd Painel-Gest-o
    ```

2.  **Inicie um servidor local:**
    Se você tiver o Python instalado, pode usar o módulo `http.server` (já vem incluído):
    ```bash
    # Para Python 3
    python -m http.server
    ```
    Ou, se tiver o Node.js, pode usar o pacote `serve` (instale-o se necessário com `npm install -g serve`):
    ```bash
    npx serve
    ```

3.  **Acesse no navegador:**
    Abra seu navegador e acesse `http://localhost:8000` (ou a porta indicada pelo seu servidor).

## 📂 Estrutura do Projeto

A estrutura de arquivos foi organizada para manter a clareza e a modularidade do código.

```
/
├── components/         # Componentes React reutilizáveis
│   ├── AISearchBar.tsx
│   ├── ContentDisplay.tsx
│   ├── Footer.tsx
│   ├── Header.tsx
│   ├── ResourceCard.tsx
│   ├── ResourceListItem.tsx
│   └── Sidebar.tsx
├── App.tsx             # Componente principal que organiza a aplicação
├── constants.tsx       # "Banco de dados" estático com categorias e recursos
├── index.html          # Ponto de entrada HTML da aplicação
├── index.tsx           # Ponto de montagem do React no DOM
├── metadata.json       # Metadados da aplicação
└── types.ts            # Definições de tipos e interfaces TypeScript
```

## 👨‍💻 Autor

Desenvolvido por **Abner Soares**.

- **Contato:** `abner.soares@kuehne-nagel.com`
- **GitHub:** [@abner6542](https://github.com/abner6542)

---
