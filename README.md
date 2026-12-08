# 🎬 CineFind - Movie & TV Show Search App

CineFind is a responsive web application that helps users discover and search for TV shows and series. Users can explore shows by genre, check ratings, view detailed information, and save their favorite shows.

The project is built using HTML, CSS, and JavaScript and uses the free TVMaze API to retrieve show information.

## 🔗 Project Links

- **Live Website:** https://aminoka-play.github.io/CineFind/
- **GitHub Repository:** https://github.com/aminoka-play/CineFind
- **Figma Design:** https://www.figma.com/design/879c7taAl5Pyh0NZjff2nl/CineFind?node-id=0-1
- **Presentation:** https://canva.link/btiulvgh975ydrn

## ✨ Features

- **Search:** Find TV shows by title.
- **Ratings:** View ratings for different shows.
- **Genre Filter:** Explore shows by Drama, Comedy, Action, Crime, Sci-Fi, Thriller, Horror, Romance, and Fantasy.
- **Sorting:** Sort shows by top rated, newest, oldest, and alphabetical order (A–Z).
- **Show Cards:** View posters, ratings, release years, and genres.
- **Details Window:** Open additional information, including description, rating, release date, language, status, and an external link.
- **Favorites:** Save favorite shows using browser local storage.
- **Dark / Light Mode:** Switch between two visual themes.
- **Responsive Design:** Works on computers, tablets, and mobile devices.
- **User Feedback:** Displays loading messages, empty search results, and error messages.

## 🛠 Technologies Used

- **HTML5** - Creates the structure of the website.
- **CSS3** - Handles styling, layout, animations, and responsive design.
- **JavaScript** - Implements search, filtering, sorting, and interactive features.
- **TVMaze API** - Provides TV show information and data.
- **Fetch API** - Sends requests to retrieve data from the API.
- **LocalStorage** - Saves favorite shows in the browser.
- **Google Fonts (Poppins)** - Provides typography for the website.
- **GitHub Pages** - Hosts the website online.

## 🚀 Installation and Launch

You do not need to install any additional libraries or obtain an API key.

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

CineFind uses the **TVMaze API**, a free API that provides information about TV shows.

- API URL: https://api.tvmaze.com
- API key: Not required.
- Request method: HTTP GET.
- Data format: JSON.

### Main API Endpoints

| Purpose | Endpoint |
|---|---|
| Get TV shows | `/shows?page=0` |
| Search by title | `/search/shows?q=batman` |

JavaScript uses `fetch()` and `async/await` to retrieve and process API data.

Example:

```javascript
const response = await fetch(
  "https://api.tvmaze.com/search/shows?q=batman"
);

const data = await response.json();
```

## 📁 Project Structure

```text
CineFind/
│
├── index.html       # Website structure
├── style.css        # Styles and responsive design
├── script.js        # JavaScript functionality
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

GitHub Pages automatically publishes the website.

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
