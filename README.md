# Authentic Salon Landing Page

Projeto de Landing Page profissional para o **Authentic Salon**, focado em sofisticação, performance e alta conversão (agendamentos).

## 🎯 O Problema
Salões de beleza costumam ter sites genéricos, lentos e com baixa taxa de conversão. A Authentic Salon necessitava de uma vitrine digital premium que refletisse a elegância de seus serviços em Mechas e Coloração, entregando as informações rapidamente.

## 🚀 Solução
Construção de uma experiência ultra veloz focada no design e fluidez. Utilizou-se os conceitos de Clean Code para manter os arquivos sustentáveis, sem bibliotecas pesadas e desnecessárias. Animações e carrosséis foram criados com Vanilla JS.

## 🛠️ Tecnologias
- **HTML5:** Estrutura otimizada e semântica;
- **CSS3 Vanilla:** Flexbox, Grid, Animações e Variáveis nativas (maior performance real sem frameworks terceiros);
- **JavaScript Vanilla:** Vanilla JS puro aplicado em módulos como IntersectionObserver para carregamentos visuais (`Reveals`) e classes Drag-and-Drop em mobile.

## 📁 Estrutura de Pastas e Clean Architecture

A estrutura obedece a um padrão simples e escalável. Sem arquivos gigantes poluindo o diretório principal:
```text
authentic-salon/
├── public/                       # Pasta pública de produção
│   ├── index.html                # Ponto de Entrada (Home)
│   ├── servicos/                 # Páginas filhas organizadas por contexto
│   │   ├── ...
│   └── assets/                   # Estilos, scripts e media
│       ├── css/style.css         # Lógica CSS com CSS Variables
│       ├── js/main.js            # Lógicas e manipulações de Eventos
│       └── img/                  # Ativos visuais super leved
├── .gitignore
├── README.md
└── .env.example                  # Variáveis prontas para uma migração Node.
```

## ⚙️ Como Rodar Localmente

O projeto não demanda dependências complexas (zero build step inicial).
1. Clone ou baixe o repositório.
2. Com o VSCode aberto, sugerimos o plugin **Live Server**.
3. Clique com o botão direito no `public/index.html` e abra-o com o Live Server.
