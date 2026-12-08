// CineFind — Search App
// API: TVMaze (free, open, no API key — works for everyone)

const API_URL = "https://api.tvmaze.com";

// button name -> genre name in the API ("" = all)
const genres = {
  "Top rated": "", "Drama": "Drama", "Comedy": "Comedy", "Action": "Action", "Crime": "Crime",
  "Sci-Fi": "Science-Fiction", "Thriller": "Thriller", "Horror": "Horror", "Romance": "Romance", "Fantasy": "Fantasy",
};

// ----- Elements -----
const grid = document.getElementById("grid");
const genresBox = document.getElementById("genres");
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const sectionTitle = document.getElementById("sectionTitle");
const message = document.getElementById("message");
const homeBtn = document.getElementById("homeBtn");
const favBtn = document.getElementById("favBtn");
const favCount = document.getElementById("favCount");
const themeBtn = document.getElementById("themeBtn");
const modal = document.getElementById("modal");
const modalContent = document.getElementById("modalContent");

// ----- Data -----
let pool = [];                      // big list of shows for genre buttons
let movies = [];                    // items shown now
let showingFavorites = false;
let favorites = JSON.parse(localStorage.getItem("favorites") || "[]");

// ----- Send a request to the API -----
async function api(path) {
  const response = await fetch(API_URL + path);
  if (!response.ok) throw new Error("Request failed");
  return response.json();
}

// make the API answer simple: one small object per show
function simplify(show) {
  return {
    id: show.id,
    title: show.name,
    poster: show.image ? show.image.medium.replace("http://", "https://") : "",
    big: show.image ? show.image.original.replace("http://", "https://") : "",
    rating: show.rating && show.rating.average ? show.rating.average : 0,
    date: show.premiered || "",
    genres: show.genres || [],
    language: show.language || "",
    status: show.status || "",
    runtime: show.averageRuntime || show.runtime || 0,
    overview: (show.summary || "").replace(/<[^>]*>/g, ""),   // remove HTML tags
    link: show.officialSite || show.url,
  };
}

// ----- Show a list of items -----
function showList(title, list) {
  showingFavorites = false;
  favBtn.classList.remove("active");
  sectionTitle.textContent = title;
  movies = list;

  if (movies.length === 0) {
    grid.innerHTML = "";
    message.textContent = "Nothing found 😕 Try another title.";
    message.hidden = false;
  } else {
    message.hidden = true;
    showMovies();
  }
}

function showLoading(title) {
  showingFavorites = false;
  favBtn.classList.remove("active");
  sectionTitle.textContent = title;
  grid.innerHTML = "";
  message.textContent = "Loading...";
  message.hidden = false;
}

function showError() {
  grid.innerHTML = "";
  message.textContent = "Something went wrong. Check your internet and try again.";
  message.hidden = false;
}

// ----- Genre buttons (use the pool of shows) -----
async function loadGenre(name) {
  showLoading(name === "Top rated" ? "Top rated shows" : name + " shows");
  try {
    if (pool.length === 0) {
      // 3 requests at the same time, 250 shows each
      const pages = await Promise.all([api("/shows?page=0"), api("/shows?page=1"), api("/shows?page=2")]);
      pool = pages.flat().map(simplify).filter((s) => s.poster && s.rating);
    }
    const genre = genres[name];
    let list = pool.filter((s) => !genre || s.genres.includes(genre));
    list.sort((a, b) => b.rating - a.rating);
    showList(name === "Top rated" ? "Top rated shows" : name + " shows", list.slice(0, 40));
  } catch (error) {
    showError();
  }
}

// ----- Search -----
async function searchShows(text) {
  showLoading('Results for "' + text + '"');
  try {
    const data = await api("/search/shows?q=" + encodeURIComponent(text));
    showList('Results for "' + text + '"', data.map((d) => simplify(d.show)));
  } catch (error) {
    showError();
  }
}

// ----- Show cards on the page -----
function showMovies() {
  let list = [...movies];

  // sorting
  if (sortSelect.value === "rating") list.sort((a, b) => b.rating - a.rating);
  if (sortSelect.value === "new") list.sort((a, b) => b.date.localeCompare(a.date));
  if (sortSelect.value === "old") list.sort((a, b) => a.date.localeCompare(b.date));
  if (sortSelect.value === "az") list.sort((a, b) => a.title.localeCompare(b.title));

  grid.innerHTML = list.map((m) => `
    <article class="card" onclick="openModal(${m.id})">
      ${m.poster
        ? `<img src="${m.poster}" alt="${m.title}" loading="lazy" />`
        : `<div class="no-poster">🎞️</div>`}
      <span class="tag-badge">⭐ ${m.rating ? m.rating.toFixed(1) : "–"}</span>
      <button class="heart ${isFavorite(m.id) ? "active" : ""}" onclick="toggleFavorite(event, ${m.id})">♥</button>
      <div class="card__body">
        <h3 class="card__title">${m.title}</h3>
        <p class="card__year">${m.date.slice(0, 4) || "—"} · ${m.genres[0] || "Show"}</p>
      </div>
    </article>
  `).join("");
}

// ----- Favorites -----
function isFavorite(id) {
  return favorites.some((f) => f.id === id);
}

function toggleFavorite(event, id) {
  event.stopPropagation();                       // do not open the window
  const movie = movies.find((m) => m.id === id);
  if (isFavorite(id)) {
    favorites = favorites.filter((f) => f.id !== id);
  } else {
    favorites.push(movie);
  }
  localStorage.setItem("favorites", JSON.stringify(favorites));
  favCount.textContent = favorites.length;

  if (showingFavorites) showFavorites();
  else showMovies();
}

function showFavorites() {
  showingFavorites = true;
  movies = [...favorites];
  sectionTitle.textContent = "My favorites";
  if (movies.length === 0) {
    grid.innerHTML = "";
    message.textContent = "No favorites yet 💔 Press ♥ on any card to save it.";
    message.hidden = false;
  } else {
    message.hidden = true;
    showMovies();
  }
}

// ----- Details window -----
function openModal(id) {
  const m = movies.find((movie) => movie.id === id);

  modalContent.innerHTML = `
    <div class="modal__info">
      ${m.big ? `<img class="modal__poster" src="${m.big}" alt="${m.title}" />` : ""}
      <div class="modal__text">
        <h3>${m.title}</h3>
        <div class="meta">
          <span>⭐ ${m.rating ? m.rating.toFixed(1) : "–"} / 10</span>
          <span>📅 ${m.date || "—"}</span>
          ${m.runtime ? `<span>⏱ ${m.runtime} min</span>` : ""}
          ${m.language ? `<span>🗣 ${m.language}</span>` : ""}
          ${m.status ? `<span>📺 ${m.status}</span>` : ""}
        </div>
        <div class="meta">${m.genres.map((g) => `<span>#${g}</span>`).join("")}</div>
        <p class="overview">${m.overview || "No description available."}</p>
        <div class="modal__actions">
          <button class="btn btn--primary" onclick="toggleFavorite(event, ${m.id}); closeModal();">
            ${isFavorite(m.id) ? "♥ Remove from favorites" : "♡ Add to favorites"}
          </button>
          <a class="btn btn--ghost" target="_blank" href="${m.link}">🔗 More info</a>
        </div>
      </div>
    </div>`;
  modal.hidden = false;
}

function closeModal() {
  modal.hidden = true;
  modalContent.innerHTML = "";
}

// ----- Genre buttons -----
function selectGenre(name) {
  document.querySelectorAll(".chip").forEach((chip) => {
    chip.classList.toggle("active", chip.textContent === name);
  });
}

genresBox.innerHTML = Object.keys(genres).map((g) => `<button class="chip">${g}</button>`).join("");

genresBox.addEventListener("click", (e) => {
  if (!e.target.classList.contains("chip")) return;
  const name = e.target.textContent;
  selectGenre(name);
  searchInput.value = "";
  homeBtn.classList.add("active");
  loadGenre(name);
});

// ----- Other buttons -----
searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = searchInput.value.trim();
  if (!text) return;
  selectGenre("");
  homeBtn.classList.add("active");
  searchShows(text);
});

function goHome() {
  searchInput.value = "";
  selectGenre("Top rated");
  homeBtn.classList.add("active");
  loadGenre("Top rated");
}
homeBtn.addEventListener("click", goHome);
document.getElementById("logo").addEventListener("click", (e) => { e.preventDefault(); goHome(); });

favBtn.addEventListener("click", () => {
  homeBtn.classList.remove("active");
  favBtn.classList.add("active");
  selectGenre("");
  showFavorites();
});

sortSelect.addEventListener("change", showMovies);

document.getElementById("modalClose").addEventListener("click", closeModal);
modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

// ----- Dark / light theme -----
function setTheme(theme) {
  document.body.classList.toggle("light", theme === "light");
  themeBtn.textContent = theme === "light" ? "☀️" : "🌙";
  localStorage.setItem("theme", theme);
}
themeBtn.addEventListener("click", () => {
  setTheme(document.body.classList.contains("light") ? "dark" : "light");
});

// ----- Start -----
setTheme(localStorage.getItem("theme") || "dark");
favCount.textContent = favorites.length;
goHome();
