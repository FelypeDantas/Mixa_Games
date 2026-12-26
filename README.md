# Mixa Games 🎮

O **Mixa Games** reúne pequenos jogos e experiências interativas em um único catálogo. A proposta é simples: encontrar algo divertido, abrir e começar a jogar.

## ✨ O catálogo

Atualmente, o portal reúne 15 experiências em categorias como ação, aventura, clássicos, criatividade, desafios, exploração e estratégia.

- Busca por nome, descrição ou categoria.
- Filtros por categoria.
- Lista de favoritos salva no navegador.
- Layout responsivo para desktop, tablet e celular.
- Acesso a jogos hospedados no próprio projeto e a experiências externas.

## 🚀 Como executar

O projeto é feito com HTML, CSS e JavaScript puro. Não precisa instalar dependências.

1. Clone o repositório:
   ```bash
   git clone https://github.com/FelypeDantas/Mixa_Games.git
   ```
2. Abra a pasta do projeto.
3. Inicie um servidor local (recomendado) ou abra o `index.html` no navegador.

Uma opção simples de servidor local, usando Python:

```bash
python -m http.server 8000
```

Depois, acesse http://localhost:8000.

## 🧰 Tecnologias

- HTML5 semântico
- CSS3 responsivo
- JavaScript moderno (sem framework)
- Google Fonts para tipografia

## 📁 Estrutura principal

```text
.
├── assets/
│   ├── css/       # Estilos do portal
│   ├── img/       # Capas e prévias dos jogos
│   └── projects/  # Jogos e experiências
├── index.html
├── script.js
└── README.md
```

## 🤝 Contribuindo

Ideias, correções e novos jogos são bem-vindos. Ao adicionar um jogo, inclua sua imagem, descrição, categoria e endereço no array `projects` em `script.js`.

## 📄 Licença

Consulte o arquivo [LICENSE.txt](./LICENSE.txt).
