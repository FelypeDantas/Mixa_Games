const projects = [
  { title: "D&D", description: "Entre em uma aventura de fantasia e descubra o que espera por você.", category: "Aventura", imgSrc: "./assets/img/DD.gif", link: "./assets/projects/DD/index.html", alt: "Prévia do jogo D&D" },
  { title: "Jogo da Cobrinha", description: "Cresça, desvie dos obstáculos e tente bater seu próprio recorde.", category: "Clássicos", imgSrc: "./assets/img/Snake.gif", link: "./assets/projects/JogoDaCobrinha/index.html", alt: "Prévia do jogo da cobrinha" },
  { title: "Loteria", description: "Faça suas combinações e teste a sorte neste jogo de números.", category: "Casual", imgSrc: "./assets/img/Loteria.png", link: "./assets/projects/Loteria/index.html", alt: "Prévia do jogo Loteria" },
  { title: "Número Secreto", description: "Use a lógica e descubra qual número está escondido.", category: "Desafio", imgSrc: "./assets/img/Numero_secreto.png", link: "./assets/projects/Jogo-do-numero-secreto/index.html", alt: "Prévia do jogo Número Secreto" },
  { title: "Alura Midi", description: "Transforme o teclado em uma pequena bateria musical.", category: "Criatividade", imgSrc: "./assets/img/alura-midi.png", link: "./assets/projects/Alura-Midi/index.html", alt: "Prévia do Alura Midi" },
  { title: "Detona Ralph", description: "Acerte o alvo, mantenha o ritmo e marque muitos pontos.", category: "Ação", imgSrc: "./assets/img/Detona_Ralph.png", link: "./assets/projects/Detona_Ralph/index.html", alt: "Prévia do jogo Detona Ralph" },
  { title: "Jogo da Memória", description: "Encontre os pares e exercite sua memória.", category: "Desafio", imgSrc: "./assets/img/memoria.png", link: "./assets/projects/Jogo_Da_Memoria/index.html", alt: "Prévia do jogo da memória" },
  { title: "Número Secreto por Voz", description: "Descubra o número usando comandos de voz.", category: "Desafio", imgSrc: "./assets/img/Numero_voz.PNG", link: "https://numero-secreto-reconhecimento-voz-seven.vercel.app/", alt: "Prévia do Número Secreto por Voz", external: true },
  { title: "Pokédex", description: "Explore criaturas, tipos e informações do universo Pokémon.", category: "Exploração", imgSrc: "./assets/img/pokedex.gif", link: "./assets/projects/pokedex/index.html", alt: "Prévia da Pokédex" },
  { title: "Yu-Gi-Oh", description: "Entre no universo dos duelos e das cartas.", category: "Estratégia", imgSrc: "./assets/img/Yo-Gi-Oh.gif", link: "./assets/projects/js-yugioh/index.html", alt: "Prévia do jogo Yu-Gi-Oh" },
  { title: "Teclado Musical", description: "Experimente sons e crie suas próprias sequências.", category: "Criatividade", imgSrc: "./assets/img/Teclado.gif", link: "./assets/projects/Teclado/index.html", alt: "Prévia do teclado musical" },
  { title: "Mario Jump", description: "Pule os obstáculos e veja até onde consegue chegar.", category: "Ação", imgSrc: "./assets/img/marioJump.gif", link: "./assets/projects/superMario/index.html", alt: "Prévia do Mario Jump" },
  { title: "Jogo da Velha", description: "O clássico duelo de estratégia em uma nova partida.", category: "Clássicos", imgSrc: "./assets/img/jogodavelha.png", link: "./assets/projects/jogodaVelha/index.html", alt: "Prévia do jogo da velha" },
  { title: "Mini Paint", description: "Solte a criatividade e faça seus próprios desenhos.", category: "Criatividade", imgSrc: "./assets/img/MiniPaint.png", link: "https://mini-paint.vercel.app/", alt: "Prévia do Mini Paint", external: true },
  { title: "Jogo da Agulha", description: "Teste sua precisão e coordenação neste desafio.", category: "Desafio", imgSrc: "./assets/img/jogo_da_agulha.png", link: "./assets/projects/Jogo_da_Agulha/index.html", alt: "Prévia do Jogo da Agulha" }
];

const container = document.getElementById("card-container");
const searchInput = document.getElementById("search-input");
const filtersContainer = document.getElementById("category-filters");
const favoritesToggle = document.getElementById("favorites-toggle");
const countElement = document.getElementById("catalog-count");
const emptyState = document.getElementById("empty-state");
const clearFiltersButton = document.getElementById("clear-filters");

const FAVORITES_KEY = "mixa-games-favorites";
let activeCategory = "Todos";
let showFavoritesOnly = false;
let favorites = loadFavorites();

function loadFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]");
    return new Set(Array.isArray(saved) ? saved.filter(name => projects.some(game => game.title === name)) : []);
  } catch {
    return new Set();
  }
}

function saveFavorites() {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify([...favorites]));
  } catch {
    // O catálogo continua funcionando mesmo se o navegador bloquear o armazenamento.
  }
}

function createCard(project) {
  const card = document.createElement("article");
  card.className = "game-card";

  const media = document.createElement("div");
  media.className = "game-media";
  const image = document.createElement("img");
  image.src = project.imgSrc;
  image.alt = project.alt;
  image.loading = "lazy";
  image.decoding = "async";
  image.onerror = () => {
    image.hidden = true;
    media.classList.add("image-unavailable");
    media.setAttribute("aria-label", "Imagem indisponível");
  };
  media.append(image);

  const category = document.createElement("span");
  category.className = "game-category";
  category.textContent = project.category;

  const favoriteButton = document.createElement("button");
  favoriteButton.className = "favorite-button";
  favoriteButton.type = "button";
  favoriteButton.textContent = favorites.has(project.title) ? "♥" : "♡";
  favoriteButton.setAttribute("aria-label", favorites.has(project.title) ? `Remover ${project.title} dos favoritos` : `Adicionar ${project.title} aos favoritos`);
  favoriteButton.setAttribute("aria-pressed", String(favorites.has(project.title)));
  favoriteButton.addEventListener("click", () => {
    if (favorites.has(project.title)) favorites.delete(project.title);
    else favorites.add(project.title);
    saveFavorites();
    renderProjects();
  });
  media.append(favoriteButton);

  const body = document.createElement("div");
  body.className = "game-card-body";
  const title = document.createElement("h3");
  title.textContent = project.title;
  const description = document.createElement("p");
  description.textContent = project.description;
  const link = document.createElement("a");
  link.className = "play-button";
  link.href = project.link;
  link.textContent = "Jogar agora";
  link.setAttribute("aria-label", `Jogar ${project.title}`);
  if (project.external) {
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }
  const arrow = document.createElement("span");
  arrow.textContent = "↗";
  arrow.setAttribute("aria-hidden", "true");
  link.append(arrow);

  body.append(category, title, description, link);
  card.append(media, body);
  return card;
}

function renderFilters() {
  const categories = ["Todos", ...new Set(projects.map(project => project.category))];
  filtersContainer.replaceChildren();

  categories.forEach(category => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "filter-chip";
    button.textContent = category;
    button.setAttribute("aria-pressed", String(activeCategory === category));
    button.addEventListener("click", () => {
      activeCategory = category;
      renderFilters();
      renderProjects();
    });
    filtersContainer.append(button);
  });
}

function renderProjects() {
  const query = searchInput.value.trim().toLocaleLowerCase("pt-BR");
  const filteredProjects = projects.filter(project => {
    const matchesSearch = [project.title, project.description, project.category]
      .some(value => value.toLocaleLowerCase("pt-BR").includes(query));
    const matchesCategory = activeCategory === "Todos" || project.category === activeCategory;
    const matchesFavorites = !showFavoritesOnly || favorites.has(project.title);
    return matchesSearch && matchesCategory && matchesFavorites;
  });

  const fragment = document.createDocumentFragment();
  filteredProjects.forEach(project => fragment.append(createCard(project)));
  container.replaceChildren(fragment);

  countElement.textContent = `${filteredProjects.length} ${filteredProjects.length === 1 ? "jogo encontrado" : "jogos encontrados"}`;
  emptyState.hidden = filteredProjects.length > 0;
}

searchInput.addEventListener("input", renderProjects);

favoritesToggle.addEventListener("click", () => {
  showFavoritesOnly = !showFavoritesOnly;
  favoritesToggle.setAttribute("aria-pressed", String(showFavoritesOnly));
  favoritesToggle.classList.toggle("is-active", showFavoritesOnly);
  renderProjects();
});

clearFiltersButton.addEventListener("click", () => {
  searchInput.value = "";
  activeCategory = "Todos";
  showFavoritesOnly = false;
  favoritesToggle.setAttribute("aria-pressed", "false");
  favoritesToggle.classList.remove("is-active");
  renderFilters();
  renderProjects();
});

document.addEventListener("keydown", event => {
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    searchInput.focus();
  }
  if (event.key === "Escape" && document.activeElement === searchInput) {
    searchInput.value = "";
    renderProjects();
    searchInput.blur();
  }
});

document.getElementById("current-year").textContent = new Date().getFullYear();
renderFilters();
renderProjects();
