# 🎬 CineFind - TV Show Search App

CineFind is a responsive web application that helps users discover and search for TV shows and series. Users can explore shows by genre, check ratings, view detailed information, sort results, and save their favorite shows.

The project is built using HTML, CSS, and JavaScript. It uses the free and public **TVMaze API** to retrieve TV show information directly from the browser.

## 🔗 Project Links

- **Live Website:** https://aminoka-play.github.io/CineFind/
- **GitHub Repository:** https://github.com/aminoka-play/CineFind
- **Figma Design:** https://www.figma.com/design/879c7taAl5Pyh0NZjff2nl/CineFind?node-id=0-1
- **Presentation:** https://canva.link/btiulvgh975ydrn

## ✨ Features

- **Search:** Find TV shows by title.
- **Ratings:** View ratings for different shows.
- **Genre Filter:** Explore shows by Drama, Comedy, Action, Crime, Sci-Fi, Thriller, Horror, Romance, and Fantasy.
- **Sorting:** Sort shows by rating, release date, and alphabetical order.
- **Show Cards:** View posters, ratings, release dates, and genres.
- **Details Window:** View additional information, including description, rating, release date, language, status, runtime, and an external link.
- **Favorites:** Save favorite shows using browser LocalStorage.
- **Dark / Light Mode:** Switch between two visual themes.
- **Responsive Design:** Works on computers, tablets, and mobile devices.
- **User Feedback:** Displays loading messages, empty search results, and error messages.

## 🛠 Technologies Used

- **HTML5** - Creates the structure of the website.
- **CSS3** - Handles styling, layout, animations, and responsive design.
- **JavaScript** - Implements search, filtering, sorting, and interactive features.
- **TVMaze API** - Provides TV show information.
- **Fetch API** - Sends HTTP requests to retrieve data from TVMaze.
- **JSON** - Format used to receive and process API responses.
- **Async / Await** - Handles asynchronous API requests.
- **LocalStorage** - Saves favorite shows and theme preferences in the browser.
- **Google Fonts (Poppins)** - Provides typography for the website.
- **GitHub Pages** - Hosts the website online.

## 🚀 Installation and Launch

You do not need to install additional libraries or obtain an API key.

### 1. Clone the repository

Open your terminal and run:

```bash
git clone https://github.com/aminoka-play/CineFind.git
```

### 2. Open the project folder

```bash
cd CineFind
```

### 3. Run the website

Open the `index.html` file in your web browser.

You can also open the project in Visual Studio Code and use the Live Server extension.

Alternatively, you can start a local server with Python:

```bash
python -m http.server 8000
```

Then open this address in your browser:

http://localhost:8000

## 🔌 API Integration

CineFind uses the **TVMaze API**, a free and public API that provides information about television shows.

### API Information

- **API Base URL:** https://api.tvmaze.com
- **API Key:** Not required.
- **Request Method:** HTTP GET.
- **Response Format:** JSON.
- **Data Source:** TVMaze.

### Main API Endpoints

| Purpose | Endpoint |
|---|---|
| Load TV shows (page 0) | `/shows?page=0` |
| Load TV shows (page 1) | `/shows?page=1` |
| Load TV shows (page 2) | `/shows?page=2` |
| Search shows by title | `/search/shows?q=batman` |

### How API Integration Works

JavaScript uses `fetch()` to send requests to the TVMaze API and `async/await` to wait for responses.

The application processes the received JSON data and converts it into a simpler format before displaying it on the website.

The `simplify()` function extracts the required information, such as show titles, posters, ratings, genres, descriptions, and other details.

### Example API Request

```javascript
const API_URL = "https://api.tvmaze.com";

async function api(path) {
  const response = await fetch(API_URL + path);

  if (!response.ok) {
    throw new Error("Request failed");
  }

  return response.json();
}
```

### Example Search Request

```javascript
const data = await api(
  "/search/shows?q=" + encodeURIComponent("Batman")
);
```

The API returns matching TV shows in JSON format, which JavaScript processes and displays on the website.

**Note:** The TVMaze API does not require an API key for the requests used in this project.

## 📁 Project Structure

```text
CineFind/
│
├── index.html       # Website structure
├── style.css        # Styles and responsive design
├── script.js        # JavaScript functionality and API integration
├── logocinema.png   # Website logo
└── README.md        # Project documentation
```

## 🌐 Deployment

The project is deployed using **GitHub Pages**.

Live website:

https://aminoka-play.github.io/CineFind/

To deploy the project:

1. Open the GitHub repository.
2. Go to Settings.
3. Select Pages.
4. Choose the `main` branch.
5. Select the root folder (`/`).
6. Save the settings.

GitHub Pages publishes the static website files. The browser sends API requests directly to the TVMaze server using JavaScript.

## 👩‍💻 Author

**Amina Anarbaeva**

Group: SCA-25B

College of Ala-Too International University

## 🙏 Credits

- **TVMaze API:** Provides TV show information.
- **Google Fonts:** Poppins font family.
- **Figma:** Used for the website design.
- **GitHub Pages:** Website hosting.

---

Made with ❤️ using HTML, CSS, and JavaScript.
