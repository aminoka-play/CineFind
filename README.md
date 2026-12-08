# 🎬 CineFind - Movie Search App

A simple and beautiful search website for TV shows and series made with **HTML, CSS and JavaScript**.
It uses the free **TVMaze API** (no API key needed), so it works for everyone.

**Author:** Amina Anarbaeva
**Group:** SCA-25B
**University:** College of Ala-Too International University

## 🔗 Links

| What | Link |
|------|------|
| Live website | https://aminoka-play.github.io/CineFind/ |
| Figma design | https://www.figma.com/design/879c7taAl5Pyh0NZjff2nl/CineFind?node-id=0-1&t=yAUdYjnV638ZuIXx-1 |
| Presentation | https://canva.link/btiulvgh975ydrn |

## ✨ Features

- 🔍 Search shows by title
- ⭐ Ratings
- 🎭 Genre buttons (Drama, Comedy, Action, Crime, Sci-Fi, Thriller, Horror, Romance, Fantasy)
- ↕️ Sorting: top rated, newest, oldest, A–Z
- 🃏 Cards with poster, rating, year and genre
- 📄 Details window: description, rating, date, language, status and link
- ❤️ Favorites saved in the browser (`localStorage`)
- 🌙 Dark / light theme
- 📱 Responsive design (phone, tablet, computer)
- ⚠️ Messages for loading, empty results and errors

## 🛠 Technologies

- HTML5
- CSS3 (Flexbox, Grid, CSS variables)
- JavaScript (`fetch`, `async/await`, `localStorage`)
- TVMaze API
- Google Fonts (Poppins)

## 🚀 Installation and launch

1. Download the project (`git clone` or ZIP from GitHub):

   ```bash
   git clone https://github.com/YOUR_USERNAME/movie-search-app.git
   cd movie-search-app
   ```

2. Open `index.html` in your browser (double click). That is all — no installation and **no API key**.

   Optional local server:

   ```bash
   python -m http.server 8000
   ```
   then open <http://localhost:8000>

## 🌐 Deployment (GitHub Pages)

1. Push the project to GitHub.
2. Repository → **Settings → Pages**.
3. Source: **Deploy from a branch**, branch **main**, folder **/ (root)** → Save.
4. The site will be available at `https://YOUR_USERNAME.github.io/movie-search-app/`.

## 🔌 API integration

- **API:** TVMaze — `https://api.tvmaze.com` (free, open, no key)
- **Method:** HTTP GET with `fetch`, answer in JSON
- **Purpose:** get shows, posters, ratings and descriptions

| Purpose | Endpoint |
|---------|----------|
| Genre buttons / top rated | `/shows?page=0` (and pages 1, 2) |
| Search by title | `/search/shows?q=batman` |

```js
const response = await fetch("https://api.tvmaze.com/search/shows?q=batman");
const data = await response.json();   // list of { score, show }
```

## 📁 Project structure

```
movie-search-app/
├── index.html   # page structure
├── style.css    # design, colors, responsive rules
├── script.js    # API requests, search, genres, favorites, window, theme
└── README.md    # this file
```

## 🙏 Credits

- Data: [TVMaze API](https://www.tvmaze.com/api) (CC BY-SA)
- Font: [Poppins](https://fonts.google.com/specimen/Poppins)
- Design: made in Figma by the author
