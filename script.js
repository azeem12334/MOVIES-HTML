
/* =====================================================
   AZEEM MOVIES - COMPLETE JAVASCRIPT
   200 MOVIES + LOCAL MP4 PLAYER
   SEARCH | CATEGORIES | FAVORITES | WATCHLIST
   TMDB | YOUTUBE | RECENT | RESUME | FULLSCREEN
===================================================== */

// =====================================================
// 1. API KEYS
// =====================================================

const TMDB_API_KEY = "cfb5b14b12426fc990909e2f7172304d";
const YOUTUBE_API_KEY = "";

// =====================================================
// 2. DOWNLOADED MOVIES - ALL MOVIES FOLDER
// =====================================================

const LOCAL_MOVIES = {
    "Badhaai Ho": "ALL MOVIES/BADHAAI HO.mp4",
    "Bajrangi Bhaijaan": "ALL MOVIES/Bajrangi-Bhaijaan.mp4",
    "Barfi!": "ALL MOVIES/BARFI.mp4",
    "Bhool Bhulaiyaa": "ALL MOVIES/BHOOL BHULAIYAA MOVIE.mp4",
    "Chup Chup Ke": "ALL MOVIES/CHUPCHUP KE MOVIE.mp4",
    "Dangal": "ALL MOVIES/dangal movie.mp4",
    "Dhamaal": "ALL MOVIES/DHAMMAL MOVIE.mp4",
    "Dream Girl": "ALL MOVIES/DREAM GIRL.mp4",
    "Fanaa": "ALL MOVIES/FAANA.mp4",
    "Housefull": "ALL MOVIES/HOUSE FULL MOVIE.mp4",
    "Jab We Met": "ALL MOVIES/JAB WE MET MOVIE.mp4",
    "Kal Ho Naa Ho": "ALL MOVIES/KAL HO NA HO MOVIE.mp4",
    "Load Wedding": "ALL MOVIES/Load-Wedding.mp4",
    "Punjab Nahi Jaungi": "ALL MOVIES/Punjab Nahi Jaungi.mp4",
    "Raanjhanaa": "ALL MOVIES/RAANJHANAA.mp4",
    "Rockstar": "ALL MOVIES/ROCKSTAR.mp4",
    "Tamasha": "ALL MOVIES/TAMASHA MOVIE.mp4",
    "Teefa in Trouble": "ALL MOVIES/Teefa-In-Trouble.mp4",
    "The Nun": "ALL MOVIES/THE NUN MOVIE.mp4",
    "Train to Busan": "ALL MOVIES/TRAIN-To-BUSAN.mp4",
    "Welcome": "ALL MOVIES/WELCOME MOVIE.mp4"
};

// Match movie names even if punctuation/capitalization differs.
function normalizeTitle(title) {
    return String(title || "")
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "");
}

function getLocalMovie(title) {
    const key = Object.keys(LOCAL_MOVIES).find(
        name => normalizeTitle(name) === normalizeTitle(title)
    );

    return key ? LOCAL_MOVIES[key] : null;
}

// =====================================================
// 3. MOVIE COLLECTION - 200 MOVIES
// =====================================================

const movieCollections = {

"Action": [
["John Wick",2014],["The Dark Knight",2008],["Avengers: Endgame",2019],["Gladiator",2000],["Mad Max: Fury Road",2015],
["Extraction",2020],["The Equalizer",2014],["Nobody",2021],["Mission: Impossible - Fallout",2018],["Top Gun: Maverick",2022],
["Fast Five",2011],["The Raid",2011],["Die Hard",1988],["Terminator 2: Judgment Day",1991],["The Matrix",1999],
["Casino Royale",2006],["Skyfall",2012],["300",2006],["Taken",2008],["RRR",2022]
],

"Comedy": [
["3 Idiots",2009],["Hera Pheri",2000],["Phir Hera Pheri",2006],["Welcome",2007],["Dhamaal",2007],
["Munna Bhai M.B.B.S.",2003],["Chup Chup Ke",2006],["Golmaal",2006],["Housefull",2010],["Bhool Bhulaiyaa",2007],
["The Hangover",2009],["Home Alone",1990],["Jumanji",1995],["Johnny English",2003],["Mr. Bean's Holiday",2007],
["Central Intelligence",2016],["Free Guy",2021],["PK",2014],["Dream Girl",2019],["Badhaai Ho",2018]
],

"Romance": [
["Titanic",1997],["The Notebook",2004],["Aashiqui 2",2013],["Jab We Met",2007],["Veer-Zaara",2004],
["Kal Ho Naa Ho",2003],["Sanam Teri Kasam",2016],["Tamasha",2015],["Yeh Jawaani Hai Deewani",2013],["Dilwale Dulhania Le Jayenge",1995],
["A Walk to Remember",2002],["Me Before You",2016],["La La Land",2016],["The Fault in Our Stars",2014],["Sita Ramam",2022],
["Rockstar",2011],["Barfi!",2012],["Mohabbatein",2000],["Raanjhanaa",2013],["Fanaa",2006]
],

"Horror": [
["The Conjuring",2013],["Insidious",2010],["The Nun",2018],["Annabelle",2014],["IT",2017],
["The Ring",2002],["A Quiet Place",2018],["Hereditary",2018],["Sinister",2012],["The Exorcist",1973],
["Evil Dead",2013],["Smile",2022],["Talk to Me",2022],["The Grudge",2004],["Train to Busan",2016],
["World War Z",2013],["Lights Out",2016],["The Babadook",2014],["1920",2008],["Stree",2018]
],

"Thriller": [
["Shutter Island",2010],["Gone Girl",2014],["Prisoners",2013],["Se7en",1995],["The Prestige",2006],
["Drishyam",2015],["Andhadhun",2018],["Kahaani",2012],["Searching",2018],["Fractured",2019],
["Now You See Me",2013],["The Invisible Guest",2016],["Get Out",2017],["The Girl on the Train",2016],["Forgotten",2017],
["Badla",2019],["Talvar",2015],["Ratsasan",2018],["The Call",2020],["A Wednesday!",2008]
],

"Sci-Fi": [
["Interstellar",2014],["Inception",2010],["Avatar",2009],["The Martian",2015],["Gravity",2013],
["Dune",2021],["Dune: Part Two",2024],["Tenet",2020],["Arrival",2016],["Edge of Tomorrow",2014],
["Ready Player One",2018],["Oblivion",2013],["Passengers",2016],["I Am Legend",2007],["Blade Runner 2049",2017],
["Jurassic Park",1993],["Transformers",2007],["Pacific Rim",2013],["The Tomorrow War",2021],["The Adam Project",2022]
],

"Drama": [
["The Shawshank Redemption",1994],["Forrest Gump",1994],["The Pursuit of Happyness",2006],["The Green Mile",1999],["A Beautiful Mind",2001],
["The Social Network",2010],["Taare Zameen Par",2007],["Dangal",2016],["Chhichhore",2019],["12th Fail",2023],
["The Father",2020],["Life of Pi",2012],["Slumdog Millionaire",2008],["Lion",2016],["The Whale",2022],
["The Imitation Game",2014],["October",2018],["Dear Zindagi",2016],["Black",2005],["Bajrangi Bhaijaan",2015]
],

"Animation": [
["Toy Story",1995],["Finding Nemo",2003],["Frozen",2013],["Coco",2017],["Inside Out",2015],
["Up",2009],["The Lion King",1994],["Zootopia",2016],["Kung Fu Panda",2008],["Shrek",2001],
["How to Train Your Dragon",2010],["Moana",2016],["Ratatouille",2007],["WALL-E",2008],["Despicable Me",2010],
["Spider-Man: Into the Spider-Verse",2018],["The Incredibles",2004],["Big Hero 6",2014],["Soul",2020],["Puss in Boots: The Last Wish",2022]
],

"Crime": [
["The Godfather",1972],["The Godfather Part II",1974],["Scarface",1983],["Goodfellas",1990],["The Departed",2006],
["Heat",1995],["Joker",2019],["Don",2006],["Don 2",2011],["Gangs of Wasseypur",2012],
["Vikram Vedha",2017],["Pushpa: The Rise",2021],["Animal",2023],["Singham",2011],["Special 26",2013],
["Baby",2015],["Mumbai Saga",2021],["Once Upon a Time in Mumbaai",2010],["The Irishman",2019],["American Gangster",2007]
],

"Pakistani": [
["The Legend of Maula Jatt",2022],["Joyland",2022],["Khuda Kay Liye",2007],["Bol",2011],["Waar",2013],
["Punjab Nahi Jaungi",2017],["Jawani Phir Nahi Ani",2015],["Teefa in Trouble",2018],["Load Wedding",2018],["Actor in Law",2016],
["Cake",2018],["Parwaaz Hai Junoon",2018],["Laal Kabootar",2019],["Teri Meri Kahaani",2012],["Bin Roye",2015],
["Superstar",2019],["London Nahi Jaunga",2022],["Quaid-e-Azam Zindabad",2022],["Money Back Guarantee",2023],["Na Maloom Afraad",2014]
]

};

// =====================================================
// 4. CREATE MOVIE LIST
// =====================================================

const movies = Object.entries(movieCollections).flatMap(([genre,list]) =>
    list.map(([title,year]) => ({
        title,
        year,
        genre,
        poster: "",
        rating: "N/A",
        overview: "",
        tmdbId: null,
        language: "unknown"
    }))
);

// =====================================================
// 5. STORAGE
// =====================================================

const STORAGE = {
    favorites: "azeem_favorites",
    watchlist: "azeem_watchlist",
    recent: "azeem_recent",
    progress: "azeem_progress",
    cache: "azeem_movie_cache"
};

function readStorage(key) {
    try {
        return JSON.parse(localStorage.getItem(key)) || [];
    } catch {
        return [];
    }
}

function saveStorage(key,value) {
    try {
        localStorage.setItem(key,JSON.stringify(value));
    } catch(error) {
        console.warn("Storage error:",error);
    }
}

let favorites = readStorage(STORAGE.favorites);
let watchlist = readStorage(STORAGE.watchlist);
let recentlyWatched = readStorage(STORAGE.recent);
let progressData = readStorage(STORAGE.progress);
let movieCache = new Map(Object.entries(readStorage(STORAGE.cache)));

const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";
const PLACEHOLDER = "https://placehold.co/400x600/151515/ffffff?text=AZEEM+MOVIES";

let selectedCategory = "All";
let selectedLanguage = "All";
let currentFilter = "All";
let searchText = "";
let currentMovie = null;
let currentModalRequest = 0;
let moviePlayer = null;

// =====================================================
// 6. HTML ELEMENTS
// =====================================================

const movieGrid = document.getElementById("movieGrid");
const categories = document.getElementById("categories");
const searchInput = document.getElementById("searchInput");
const emptyMessage = document.getElementById("emptyMessage");
const movieModal = document.getElementById("movieModal");
const modalPoster = document.getElementById("modalPoster");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalRating = document.getElementById("modalRating");
const modalYear = document.getElementById("modalYear");
const modalGenre = document.getElementById("modalGenre");
const closeModal = document.getElementById("closeModal");
const downloadLink = document.getElementById("downloadLink");

// =====================================================
// 7. HELPERS
// =====================================================

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g,char => ({
        "&":"&amp;",
        "<":"&lt;",
        ">":"&gt;",
        '"':"&quot;",
        "'":"&#039;"
    })[char]);
}

function isSaved(list,movie) {
    return list.includes(movie.title);
}

function findMovie(title) {
    return movies.find(movie => movie.title === title);
}

function setPosterImage(img,poster) {
    if(!img) return;

    img.onerror = () => {
        img.onerror = null;
        img.src = PLACEHOLDER;
    };

    img.src = poster || PLACEHOLDER;
}

// =====================================================
// 8. TMDB
// =====================================================

function isValidCache(data) {
    return !!(data && data.poster && data.tmdbId);
}

function chooseBestTMDBMatch(results,movie) {
    if(!Array.isArray(results) || !results.length) return null;

    const normalize = value =>
        String(value || "").toLowerCase().replace(/[^a-z0-9]/g,"");

    const target = normalize(movie.title);

    const ranked = results.map(item => {
        const candidate = normalize(item.title || item.original_title);
        const year = Number(String(item.release_date || "").slice(0,4));

        let score = 0;

        if(candidate === target) score += 100;
        else if(candidate.includes(target) || target.includes(candidate)) score += 30;

        if(year === Number(movie.year)) score += 60;
        else if(year && Math.abs(year-movie.year) <= 1) score += 15;

        if(item.poster_path) score += 10;
        if(item.overview) score += 2;

        return {item,score};
    });

    ranked.sort((a,b) => b.score-a.score);

    return ranked[0]?.score >= 30 ? ranked[0].item : null;
}

async function getMovieFromTMDB(movie) {
    if(!TMDB_API_KEY) return null;

    const key = `${movie.title}-${movie.year}`;
    const cached = movieCache.get(key);

    if(isValidCache(cached)) return cached;

    try {
        const url = new URL("https://api.themoviedb.org/3/search/movie");

        url.searchParams.set("api_key",TMDB_API_KEY);
        url.searchParams.set("query",movie.title);
        url.searchParams.set("year",movie.year);

        const response = await fetch(url);

        if(!response.ok) throw new Error("TMDB error: "+response.status);

        const result = await response.json();
        const match = chooseBestTMDBMatch(result.results,movie);

        if(!match) return null;

        const data = {
            poster: match.poster_path ? IMAGE_BASE+match.poster_path : "",
            rating: Number(match.vote_average || 0).toFixed(1),
            overview: match.overview || "No description available.",
            tmdbId: match.id || null,
            language: match.original_language || "unknown"
        };

        movieCache.set(key,data);
        saveStorage(STORAGE.cache,Object.fromEntries(movieCache));

        return data;

    } catch(error) {
        console.warn("TMDB:",error);
        return null;
    }
}

async function loadMovieInformation() {
    if(!TMDB_API_KEY) return;

    for(let i=0;i<movies.length;i+=5) {
        await Promise.all(movies.slice(i,i+5).map(async movie => {
            const data = await getMovieFromTMDB(movie);

            if(data) {
                Object.assign(movie,data);
                updateExistingMovieCard(movie);

                if(currentMovie === movie) {
                    updateModalDetails(movie);
                }
            }
        }));
    }
}

// =====================================================
// 9. MOVIE CARDS
// =====================================================

function createMovieCard(movie) {
    const card = document.createElement("article");

    card.className = "movie-card";
    card.dataset.movieTitle = movie.title;

    card.innerHTML = `
        <div class="movie-poster">
            <img alt="${escapeHTML(movie.title)}" loading="lazy">
            <div class="movie-overlay">
                <span class="play-icon">▶</span>
                <span>View Details</span>
            </div>
        </div>

        <div class="movie-info">
            <h3>${escapeHTML(movie.title)}</h3>
            <div class="movie-meta">
                <span>${movie.year}</span>
                <span class="movie-rating">⭐ ${movie.rating}</span>
            </div>
            <span class="movie-genre">${escapeHTML(movie.genre)}</span>
        </div>

        <div class="azeem-card-actions">
            <button type="button" class="favorite-button">🤍 Favorite</button>
            <button type="button" class="watchlist-button">🔖 Later</button>
        </div>
    `;

    setPosterImage(card.querySelector("img"),movie.poster);

    card.querySelector(".movie-poster").onclick = () => openMovie(movie);
    card.querySelector(".movie-info").onclick = () => openMovie(movie);

    card.querySelector(".favorite-button").onclick = e => {
        e.stopPropagation();
        toggleSaved(favorites,STORAGE.favorites,movie);
    };

    card.querySelector(".watchlist-button").onclick = e => {
        e.stopPropagation();
        toggleSaved(watchlist,STORAGE.watchlist,movie);
    };

    return card;
}

function updateExistingMovieCard(movie) {
    if(!movieGrid) return;

    const card = Array.from(movieGrid.children)
        .find(item => item.dataset.movieTitle === movie.title);

    if(!card) return;

    const img = card.querySelector(".movie-poster img");

    if(img && movie.poster) {
        setPosterImage(img,movie.poster);
    }

    const rating = card.querySelector(".movie-rating");

    if(rating) rating.textContent = "⭐ "+movie.rating;

    const fav = card.querySelector(".favorite-button");
    const later = card.querySelector(".watchlist-button");

    if(fav) {
        fav.textContent = isSaved(favorites,movie) ? "❤️ Saved" : "🤍 Favorite";
    }

    if(later) {
        later.textContent = isSaved(watchlist,movie) ? "✓ Saved" : "🔖 Later";
    }
}

// =====================================================
// 10. CATEGORIES
// =====================================================

function createCategories() {
    if(!categories) return;

    categories.innerHTML = "";

    ["All",...Object.keys(movieCollections)].forEach(genre => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "category-btn" +
            (genre === selectedCategory ? " active" : "");

        button.textContent = genre;

        button.onclick = () => {
            selectedCategory = genre;
            currentFilter = "All";

            createCategories();
            displayMovies();
        };

        categories.appendChild(button);
    });
}

// =====================================================
// 11. EXTRA FILTERS
// =====================================================

function createExtraFilters() {
    const host = categories || movieGrid?.parentElement;

    if(!host || document.getElementById("azeemExtraFilters")) return;

    const bar = document.createElement("div");

    bar.id = "azeemExtraFilters";
    bar.className = "azeem-filter-bar";

    bar.innerHTML = `
        <select class="azeem-select" id="azeemLanguage">
            <option value="All">All Languages</option>
            <option value="hi">Hindi</option>
            <option value="en">English</option>
            <option value="ur">Urdu</option>
        </select>

        <button type="button" class="azeem-btn" id="showFavorites">❤️ Favorites</button>
        <button type="button" class="azeem-btn" id="showWatchlist">🔖 Watchlist</button>
        <button type="button" class="azeem-btn" id="showRecent">🕘 Recent</button>
        <button type="button" class="azeem-btn" id="showAllMovies">🎬 All Movies</button>
    `;

    host.insertAdjacentElement("afterend",bar);

    document.getElementById("azeemLanguage").onchange = e => {
        selectedLanguage = e.target.value;
        displayMovies();
    };

    document.getElementById("showFavorites").onclick = () => setFilter("Favorites");
    document.getElementById("showWatchlist").onclick = () => setFilter("Watchlist");
    document.getElementById("showRecent").onclick = () => setFilter("Recent");

    document.getElementById("showAllMovies").onclick = () => {
        selectedCategory = "All";
        selectedLanguage = "All";
        currentFilter = "All";

        document.getElementById("azeemLanguage").value = "All";

        createCategories();
        displayMovies();
    };
}

function setFilter(filter) {
    currentFilter = filter;
    selectedCategory = "All";

    createCategories();
    displayMovies();
}

// =====================================================
// 12. DISPLAY MOVIES
// =====================================================

function displayMovies() {
    if(!movieGrid) {
        console.error("movieGrid element missing in HTML.");
        return;
    }

    const filtered = movies.filter(movie => {
        let categoryMatch = true;

        if(currentFilter === "Favorites") {
            categoryMatch = isSaved(favorites,movie);
        } else if(currentFilter === "Watchlist") {
            categoryMatch = isSaved(watchlist,movie);
        } else if(currentFilter === "Recent") {
            categoryMatch = isSaved(recentlyWatched,movie);
        } else if(selectedCategory !== "All") {
            categoryMatch = movie.genre === selectedCategory;
        }

        const languageMatch = selectedLanguage === "All" ||
            movie.language === "unknown" ||
            movie.language === selectedLanguage;

        const searchMatch =
            movie.title.toLowerCase().includes(searchText) ||
            movie.genre.toLowerCase().includes(searchText) ||
            String(movie.year).includes(searchText);

        return categoryMatch && languageMatch && searchMatch;
    });

    if(emptyMessage) {
        emptyMessage.style.display = filtered.length ? "none" : "block";
        emptyMessage.textContent = filtered.length ? "" : "No movies found.";
    }

    const fragment = document.createDocumentFragment();

    filtered.forEach(movie => {
        let card = Array.from(movieGrid.children)
            .find(item => item.dataset.movieTitle === movie.title);

        if(!card) {
            card = createMovieCard(movie);
        }

        updateExistingMovieCard(movie);
        fragment.appendChild(card);
    });

    movieGrid.replaceChildren(fragment);
}

// =====================================================
// 13. FAVORITES AND WATCHLIST
// =====================================================

function toggleSaved(list,key,movie) {
    const index = list.indexOf(movie.title);

    if(index >= 0) {
        list.splice(index,1);
    } else {
        list.push(movie.title);
    }

    saveStorage(key,list);
    displayMovies();
    updateModalSaveButtons();
}

function addToRecentlyWatched(movie) {
    recentlyWatched = recentlyWatched.filter(t => t !== movie.title);

    recentlyWatched.unshift(movie.title);
    recentlyWatched = recentlyWatched.slice(0,30);

    saveStorage(STORAGE.recent,recentlyWatched);
}

// =====================================================
// 14. MOVIE MODAL
// =====================================================

function updateModalDetails(movie) {
    if(modalTitle) modalTitle.textContent = movie.title;
    if(modalYear) modalYear.textContent = movie.year;
    if(modalGenre) modalGenre.textContent = movie.genre;

    if(modalRating) {
        modalRating.textContent = movie.rating === "N/A"
            ? "Rating unavailable"
            : "⭐ "+movie.rating+"/10";
    }

    if(modalDescription) {
        modalDescription.textContent =
            movie.overview || "No description available.";
    }

    if(modalPoster) {
        setPosterImage(modalPoster,movie.poster);
    }
}

function createModalExtras() {
    if(!movieModal || document.getElementById("azeemModalExtras")) return;

    const panel = document.createElement("div");

    panel.id = "azeemModalExtras";
    panel.className = "azeem-extra-controls";

    panel.innerHTML = `
        <button type="button" class="azeem-btn" id="modalFavorite">❤️ Favorite</button>
        <button type="button" class="azeem-btn" id="modalWatchlist">🔖 Watch Later</button>
        <button type="button" class="azeem-btn" id="modalPlay">▶ Play Movie</button>
        <button type="button" class="azeem-btn" id="youtubeSearchButton">▶ YouTube Videos</button>
    `;

    const content = movieModal.querySelector(".modal-content") || movieModal;

    content.appendChild(panel);

    document.getElementById("modalFavorite").onclick = () => {
        if(currentMovie) {
            toggleSaved(favorites,STORAGE.favorites,currentMovie);
        }
    };

    document.getElementById("modalWatchlist").onclick = () => {
        if(currentMovie) {
            toggleSaved(watchlist,STORAGE.watchlist,currentMovie);
        }
    };

    document.getElementById("modalPlay").onclick = () => {
        if(currentMovie) {
            findAndPlayMovie(currentMovie);
        }
    };

    document.getElementById("youtubeSearchButton").onclick = () => {
        if(currentMovie) {
            searchYouTubeMovie(currentMovie);
        }
    };
}

function updateModalSaveButtons() {
    if(!currentMovie) return;

    const fav = document.getElementById("modalFavorite");
    const later = document.getElementById("modalWatchlist");

    if(fav) {
        fav.textContent = isSaved(favorites,currentMovie)
            ? "❤️ Favorited"
            : "🤍 Favorite";
    }

    if(later) {
        later.textContent = isSaved(watchlist,currentMovie)
            ? "✓ In Watchlist"
            : "🔖 Watch Later";
    }
}

async function openMovie(movie) {
    if(!movieModal) return;

    currentMovie = movie;
    const request = ++currentModalRequest;

    movieModal.style.display = "flex";
    document.body.style.overflow = "hidden";

    updateModalDetails(movie);
    addToRecentlyWatched(movie);

    createModalExtras();
    createAdvancedPlayer();
    updateModalSaveButtons();

    const localFile = getLocalMovie(movie.title);
    const status = document.getElementById("azeemSourceStatus");

    if(status) {
        status.textContent = localFile
            ? "Your downloaded movie is ready. Press Play Movie."
            : "No downloaded copy found. You can search online.";
    }

    const data = await getMovieFromTMDB(movie);

    if(request !== currentModalRequest) return;

    if(data) {
        Object.assign(movie,data);
        updateModalDetails(movie);
    }
}

// =====================================================
// 15. CLOSE MODAL
// =====================================================

function closeMovieModal() {
    if(!movieModal) return;

    currentModalRequest++;
    movieModal.style.display = "none";

    document.body.style.overflow = "";
    currentMovie = null;

    stopPlayer();
}

if(closeModal) {
    closeModal.addEventListener("click",closeMovieModal);
}

if(movieModal) {
    movieModal.addEventListener("click",e => {
        if(e.target === movieModal) {
            closeMovieModal();
        }
    });
}

document.addEventListener("keydown",e => {
    if(e.key === "Escape" && movieModal?.style.display === "flex") {
        closeMovieModal();
    }
});

// =====================================================
// 16. VIDEO PLAYER
// =====================================================

function createAdvancedPlayer() {
    if(!movieModal || document.getElementById("azeemPlayerPanel")) return;

    const panel = document.createElement("div");

    panel.id = "azeemPlayerPanel";
    panel.className = "azeem-player-panel";

    panel.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center">
            <strong style="color:white">AZEEM PLAYER</strong>
            <button type="button" class="azeem-btn" id="playerMinimize">− Minimize</button>
        </div>

        <video id="azeemVideo" controls playsinline preload="metadata"
            style="width:100%;max-height:450px;background:#000"></video>

        <div class="azeem-player-tools">
            <select class="azeem-select" id="videoSpeed">
                <option value="0.5">0.5x</option>
                <option value="0.75">0.75x</option>
                <option value="1" selected>Normal</option>
                <option value="1.25">1.25x</option>
                <option value="1.5">1.5x</option>
                <option value="2">2x</option>
            </select>

            <button type="button" class="azeem-btn" id="playerFullscreen">⛶ Fullscreen</button>
            <button type="button" class="azeem-btn" id="playerStop">■ Stop</button>
        </div>

        <div id="azeemSourceStatus" class="azeem-source-status">
            Select a movie and press Play Movie.
        </div>

        <div id="azeemStreamResults"></div>
    `;

    const content = movieModal.querySelector(".modal-content") || movieModal;

    content.appendChild(panel);

    moviePlayer = document.getElementById("azeemVideo");

    document.getElementById("playerMinimize").onclick = () => {
        panel.classList.toggle("minimized");
    };

    document.getElementById("videoSpeed").onchange = e => {
        if(moviePlayer) {
            moviePlayer.playbackRate = Number(e.target.value);
        }
    };

    document.getElementById("playerFullscreen").onclick = async () => {
        try {
            if(!document.fullscreenElement) {
                await moviePlayer.requestFullscreen();
            } else {
                await document.exitFullscreen();
            }
        } catch(error) {
            console.warn("Fullscreen error:",error);
        }
    };

    document.getElementById("playerStop").onclick = stopPlayer;

    moviePlayer.addEventListener("timeupdate",savePlaybackProgress);

    moviePlayer.addEventListener("ended",() => {
        if(!currentMovie) return;

        progressData = progressData.filter(
            p => p.title !== currentMovie.title
        );

        saveStorage(STORAGE.progress,progressData);
    });

    moviePlayer.addEventListener("error",() => {
        const status = document.getElementById("azeemSourceStatus");

        if(status) {
            status.textContent =
                "Video load nahi hui. Filename, folder path aur MP4 codec check karo.";
        }
    });
}

function stopPlayer() {
    if(!moviePlayer) return;

    moviePlayer.pause();
    moviePlayer.removeAttribute("src");
    moviePlayer.load();
}

function playVideo(url,title) {
    createAdvancedPlayer();

    if(!moviePlayer) return;

    const status = document.getElementById("azeemSourceStatus");
    const panel = document.getElementById("azeemPlayerPanel");

    if(panel) {
        panel.scrollIntoView({behavior:"smooth",block:"center"});
    }

    moviePlayer.pause();
    moviePlayer.src = url;
    moviePlayer.load();

    if(status) {
        status.textContent = "Loading video: "+title;
    }

    moviePlayer.play().then(() => {
        if(status) {
            status.textContent = "Now playing: "+title;
        }
    }).catch(error => {
        console.warn("Playback error:",error);

        if(status) {
            status.textContent =
                "Video play nahi hui. Play button dobara press karo ya file path check karo.";
        }
    });
}

// =====================================================
// 17. PLAY LOCAL DOWNLOADED MOVIE
// =====================================================

async function findAndPlayMovie(movie) {
    createAdvancedPlayer();

    const status = document.getElementById("azeemSourceStatus");
    const results = document.getElementById("azeemStreamResults");

    if(!status || !results) return;

    stopPlayer();
    results.innerHTML = "";

    const localMovie = getLocalMovie(movie.title);

    if(localMovie) {
        status.textContent = "Your downloaded movie is loading...";

        playVideo(localMovie,movie.title);
        return;
    }

    status.textContent = "No downloaded copy found for this movie.";

    results.innerHTML = `
        <p style="color:white">
            This movie is not in your ALL MOVIES folder yet.
        </p>
    `;
}

// =====================================================
// 18. YOUTUBE SEARCH
// =====================================================

async function searchYouTubeMovie(movie) {
    const content = movieModal?.querySelector(".modal-content") || movieModal;

    if(!content) return;

    let area = document.getElementById("azeemYoutubeResults");

    if(!area) {
        area = document.createElement("div");
        area.id = "azeemYoutubeResults";
        area.className = "azeem-youtube-results";

        content.appendChild(area);
    }

    const searchURL =
        "https://www.youtube.com/results?search_query=" +
        encodeURIComponent(movie.title+" official movie");

    if(!YOUTUBE_API_KEY) {
        area.innerHTML = `
            <p style="color:white">
                YouTube search:
                <a target="_blank" rel="noopener noreferrer"
                   href="${searchURL}">
                   Search ${escapeHTML(movie.title)} on YouTube
                </a>
            </p>
        `;

        return;
    }

    area.textContent = "Searching YouTube...";

    try {
        const url = new URL("https://www.googleapis.com/youtube/v3/search");

        url.searchParams.set("part","snippet");
        url.searchParams.set("q",movie.title+" "+movie.year+" official");
        url.searchParams.set("type","video");
        url.searchParams.set("maxResults","8");
        url.searchParams.set("key",YOUTUBE_API_KEY);

        const response = await fetch(url);

        if(!response.ok) {
            throw new Error("YouTube API error");
        }

        const data = await response.json();

        area.innerHTML = "";

        if(!data.items?.length) {
            area.textContent = "No YouTube videos found.";
            return;
        }

        data.items.forEach(item => {
            const videoId = item.id.videoId;
            const button = document.createElement("button");

            button.type = "button";
            button.className = "azeem-youtube-item";

            const img = document.createElement("img");

            img.src = item.snippet.thumbnails.medium?.url || "";
            img.alt = "";

            const title = document.createElement("span");

            title.textContent = item.snippet.title;

            button.append(img,title);

            button.onclick = () => playYouTubeVideo(videoId,area);

            area.appendChild(button);
        });

    } catch(error) {
        console.error(error);

        area.innerHTML = `
            <a target="_blank" rel="noopener noreferrer"
               href="${searchURL}">
               Search directly on YouTube
            </a>
        `;
    }
}

function playYouTubeVideo(videoId,area) {
    const frame = document.createElement("iframe");

    frame.className = "azeem-youtube-frame";

    frame.src =
        `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1`;

    frame.title = "YouTube video player";

    frame.allow =
        "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";

    frame.referrerPolicy = "strict-origin-when-cross-origin";
    frame.allowFullscreen = true;

    area.replaceChildren(frame);
}

// =====================================================
// 19. PLAYBACK PROGRESS AND RESUME
// =====================================================

function savePlaybackProgress() {
    if(!currentMovie || !moviePlayer?.duration) return;

    const record = {
        title: currentMovie.title,
        time: moviePlayer.currentTime,
        duration: moviePlayer.duration,
        updated: Date.now()
    };

    progressData = progressData.filter(
        p => p.title !== currentMovie.title
    );

    progressData.unshift(record);
    progressData = progressData.slice(0,30);

    saveStorage(STORAGE.progress,progressData);
}

function resumeMovie(title) {
    const movie = findMovie(title);

    const progress = progressData.find(
        p => p.title === title
    );

    if(!movie || !progress) return;

    openMovie(movie).then(() => {
        findAndPlayMovie(movie);

        if(moviePlayer) {
            const restoreTime = () => {
                moviePlayer.currentTime = progress.time || 0;
                moviePlayer.removeEventListener("loadedmetadata",restoreTime);
            };

            moviePlayer.addEventListener("loadedmetadata",restoreTime);
        }
    });
}

// =====================================================
// 20. DOWNLOAD LINK
// =====================================================

function setDownload(filePath,fileName) {
    if(!downloadLink) return;

    downloadLink.href = filePath;
    downloadLink.download = fileName || "movie.mp4";
    downloadLink.style.display = "inline-block";
}

// =====================================================
// 21. SEARCH
// =====================================================

if(searchInput) {
    searchInput.addEventListener("input",e => {
        searchText = e.target.value.trim().toLowerCase();
        displayMovies();
    });
}

// =====================================================
// 22. NAVIGATION
// =====================================================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if(menuBtn && navLinks) {
    menuBtn.onclick = () => {
        navLinks.classList.toggle("show");
    };

    navLinks.querySelectorAll("a").forEach(link => {
        link.onclick = () => {
            navLinks.classList.remove("show");
        };
    });
}

// =====================================================
// 23. INITIALIZE WEBSITE
// =====================================================

function initializeAzeemMovies() {
    if(!movieGrid) {
        console.error("HTML mein id='movieGrid' nahi mili.");
        return;
    }

    movies.forEach(movie => {
        const key = `${movie.title}-${movie.year}`;
        const cached = movieCache.get(key);

        if(isValidCache(cached)) {
            Object.assign(movie,cached);
        }
    });

    createCategories();
    createExtraFilters();
    createModalExtras();
    createAdvancedPlayer();

    displayMovies();

    loadMovieInformation();

    console.log("AZEEM MOVIES READY");
    console.log("Total catalogue movies:",movies.length);
    console.log("Downloaded local movies:",Object.keys(LOCAL_MOVIES).length);
    console.log("Local movie names:",Object.keys(LOCAL_MOVIES));
}

if(document.readyState === "loading") {
    document.addEventListener(
        "DOMContentLoaded",
        initializeAzeemMovies,
        {once:true}
    );
} else {
    initializeAzeemMovies();
}
