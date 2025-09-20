// Movie Database
let movies = [
    {
        id: 1,
        title: "Интерстеллар",
        year: 2014,
        genre: "sci-fi",
        rating: 8.6,
        description: "Когда засуха, пыльные бури и вымирание угрожают человечеству, группа астронавтов отправляется через червоточину в космосе, чтобы найти новый дом для человечества.",
        poster: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400&h=600&fit=crop",
        director: "Кристофер Нолан",
        duration: 169,
        type: "movie"
    },
    {
        id: 2,
        title: "Побег из Шоушенка",
        year: 1994,
        genre: "drama",
        rating: 9.3,
        description: "Бухгалтер Энди Дюфрейн обвинён в убийстве своей жены и её любовника. Попав в тюрьму под названием Шоушенк, он сталкивается с жестокостью тюремного быта.",
        poster: "https://images.unsplash.com/photo-1489599804340-0b8a0b0b0b0b?w=400&h=600&fit=crop",
        director: "Фрэнк Дарабонт",
        duration: 142,
        type: "movie"
    },
    {
        id: 3,
        title: "Криминальное чтиво",
        year: 1994,
        genre: "thriller",
        rating: 8.9,
        description: "Двое бандитов Винсент Вега и Джулс Винфилд ведут философские беседы в перерывах между разборками и решением проблем с должниками криминального босса Марселласа Уоллеса.",
        poster: "https://images.unsplash.com/photo-1489599804340-0b8a0b0b0b0b?w=400&h=600&fit=crop",
        director: "Квентин Тарантино",
        duration: 154,
        type: "movie"
    },
    {
        id: 4,
        title: "Во все тяжкие",
        year: 2008,
        genre: "drama",
        rating: 9.5,
        description: "Школьный учитель химии Уолтер Уайт узнаёт, что болен раком лёгких. Чтобы обеспечить семью, он начинает изготавливать метамфетамин.",
        poster: "https://images.unsplash.com/photo-1489599804340-0b8a0b0b0b0b?w=400&h=600&fit=crop",
        director: "Винс Гиллиган",
        duration: 60,
        type: "series"
    },
    {
        id: 5,
        title: "Игра престолов",
        year: 2011,
        genre: "drama",
        rating: 9.2,
        description: "В вымышленном мире, где лето длится десятилетия, а зима может длиться всю жизнь, разворачивается жестокая борьба за власть между благородными домами.",
        poster: "https://images.unsplash.com/photo-1489599804340-0b8a0b0b0b0b?w=400&h=600&fit=crop",
        director: "Дэвид Бениофф",
        duration: 60,
        type: "series"
    }
];

let currentFilteredMovies = [...movies];
let currentSection = 'movies';

// DOM Elements
const moviesGrid = document.getElementById('moviesGrid');
const seriesGrid = document.getElementById('seriesGrid');
const topRatedGrid = document.getElementById('topRatedGrid');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const genreFilter = document.getElementById('genreFilter');
const yearFilter = document.getElementById('yearFilter');
const ratingFilter = document.getElementById('ratingFilter');
const clearFiltersBtn = document.getElementById('clearFilters');
const addMovieModal = document.getElementById('addMovieModal');
const movieDetailsModal = document.getElementById('movieDetailsModal');
const addMovieForm = document.getElementById('addMovieForm');

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    displayMovies();
    setupEventListeners();
    setupNavigation();
});

// Event Listeners
function setupEventListeners() {
    // Search functionality
    searchBtn.addEventListener('click', handleSearch);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });

    // Filter functionality
    genreFilter.addEventListener('change', applyFilters);
    yearFilter.addEventListener('change', applyFilters);
    ratingFilter.addEventListener('change', applyFilters);
    clearFiltersBtn.addEventListener('click', clearFilters);

    // Form submission
    addMovieForm.addEventListener('submit', handleAddMovie);

    // Modal close on outside click
    window.addEventListener('click', function(e) {
        if (e.target === addMovieModal) {
            closeAddMovieModal();
        }
        if (e.target === movieDetailsModal) {
            closeMovieDetailsModal();
        }
    });
}

// Navigation
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Get section ID
            const sectionId = this.getAttribute('href').substring(1);
            currentSection = sectionId;
            
            // Scroll to section
            document.getElementById(sectionId).scrollIntoView({
                behavior: 'smooth'
            });
            
            // Update display based on section
            updateDisplayForSection(sectionId);
        });
    });
}

function updateDisplayForSection(sectionId) {
    switch(sectionId) {
        case 'movies':
            displayMovies();
            break;
        case 'series':
            displaySeries();
            break;
        case 'top-rated':
            displayTopRated();
            break;
        default:
            displayMovies();
    }
}

// Display Functions
function displayMovies() {
    const movieMovies = currentFilteredMovies.filter(movie => movie.type === 'movie');
    renderMovieGrid(moviesGrid, movieMovies);
}

function displaySeries() {
    const seriesMovies = currentFilteredMovies.filter(movie => movie.type === 'series');
    renderMovieGrid(seriesGrid, seriesMovies);
}

function displayTopRated() {
    const topRated = [...currentFilteredMovies]
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 10);
    renderMovieGrid(topRatedGrid, topRated);
}

function renderMovieGrid(container, moviesToRender) {
    if (moviesToRender.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-film"></i>
                <h3>Фильмы не найдены</h3>
                <p>Попробуйте изменить фильтры или добавить новый фильм</p>
            </div>
        `;
        return;
    }

    container.innerHTML = moviesToRender.map(movie => `
        <div class="movie-card" onclick="showMovieDetails(${movie.id})">
            <img src="${movie.poster}" alt="${movie.title}" class="movie-poster" 
                 onerror="this.src='https://via.placeholder.com/400x600/667eea/ffffff?text=No+Image'">
            <div class="movie-info">
                <h3 class="movie-title">${movie.title}</h3>
                <div class="movie-meta">
                    <span class="movie-year">${movie.year}</span>
                    <div class="movie-rating">
                        <i class="fas fa-star"></i>
                        <span>${movie.rating}</span>
                    </div>
                </div>
                <p class="movie-description">${movie.description}</p>
                <span class="movie-genre">${getGenreName(movie.genre)}</span>
            </div>
        </div>
    `).join('');
}

// Search and Filter Functions
function handleSearch() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    
    if (searchTerm === '') {
        currentFilteredMovies = [...movies];
    } else {
        currentFilteredMovies = movies.filter(movie => 
            movie.title.toLowerCase().includes(searchTerm) ||
            movie.director.toLowerCase().includes(searchTerm) ||
            movie.description.toLowerCase().includes(searchTerm)
        );
    }
    
    applyFilters();
}

function applyFilters() {
    let filtered = [...currentFilteredMovies];
    
    // Genre filter
    const selectedGenre = genreFilter.value;
    if (selectedGenre) {
        filtered = filtered.filter(movie => movie.genre === selectedGenre);
    }
    
    // Year filter
    const selectedYear = yearFilter.value;
    if (selectedYear) {
        filtered = filtered.filter(movie => movie.year == selectedYear);
    }
    
    // Rating filter
    const selectedRating = ratingFilter.value;
    if (selectedRating) {
        filtered = filtered.filter(movie => movie.rating >= parseFloat(selectedRating));
    }
    
    currentFilteredMovies = filtered;
    updateDisplayForSection(currentSection);
}

function clearFilters() {
    genreFilter.value = '';
    yearFilter.value = '';
    ratingFilter.value = '';
    searchInput.value = '';
    currentFilteredMovies = [...movies];
    updateDisplayForSection(currentSection);
}

// Add Movie Functions
function showAddMovieModal() {
    addMovieModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeAddMovieModal() {
    addMovieModal.style.display = 'none';
    document.body.style.overflow = 'auto';
    addMovieForm.reset();
}

function handleAddMovie(e) {
    e.preventDefault();
    
    const formData = new FormData(addMovieForm);
    const newMovie = {
        id: Date.now(), // Simple ID generation
        title: document.getElementById('movieTitle').value,
        year: parseInt(document.getElementById('movieYear').value),
        genre: document.getElementById('movieGenre').value,
        rating: parseFloat(document.getElementById('movieRating').value),
        description: document.getElementById('movieDescription').value,
        poster: document.getElementById('moviePoster').value || 'https://via.placeholder.com/400x600/667eea/ffffff?text=No+Image',
        director: document.getElementById('movieDirector').value,
        duration: parseInt(document.getElementById('movieDuration').value),
        type: document.getElementById('movieType').value
    };
    
    // Validate form
    if (validateMovieForm(newMovie)) {
        movies.push(newMovie);
        currentFilteredMovies = [...movies];
        
        // Show success message
        showMessage('Фильм успешно добавлен!', 'success');
        
        // Close modal and reset form
        closeAddMovieModal();
        
        // Update display
        updateDisplayForSection(currentSection);
        
        // Save to localStorage
        saveMoviesToStorage();
    }
}

function validateMovieForm(movie) {
    if (!movie.title.trim()) {
        showMessage('Пожалуйста, введите название фильма', 'error');
        return false;
    }
    
    if (movie.year < 1900 || movie.year > 2024) {
        showMessage('Год должен быть между 1900 и 2024', 'error');
        return false;
    }
    
    if (movie.rating < 1 || movie.rating > 10) {
        showMessage('Рейтинг должен быть между 1 и 10', 'error');
        return false;
    }
    
    if (!movie.description.trim()) {
        showMessage('Пожалуйста, введите описание фильма', 'error');
        return false;
    }
    
    if (!movie.director.trim()) {
        showMessage('Пожалуйста, введите имя режиссера', 'error');
        return false;
    }
    
    if (movie.duration < 1) {
        showMessage('Длительность должна быть больше 0', 'error');
        return false;
    }
    
    return true;
}

// Movie Details Functions
function showMovieDetails(movieId) {
    const movie = movies.find(m => m.id === movieId);
    if (!movie) return;
    
    const movieDetails = document.getElementById('movieDetails');
    movieDetails.innerHTML = `
        <div class="movie-details">
            <img src="${movie.poster}" alt="${movie.title}" class="movie-details-poster"
                 onerror="this.src='https://via.placeholder.com/400x600/667eea/ffffff?text=No+Image'">
            <div class="movie-details-info">
                <h2>${movie.title}</h2>
                <div class="movie-details-meta">
                    <span>${movie.year}</span>
                    <span>${getGenreName(movie.genre)}</span>
                    <span><i class="fas fa-star"></i> ${movie.rating}</span>
                    <span>${movie.duration} мин</span>
                </div>
                <p class="movie-details-description">${movie.description}</p>
                <p class="movie-details-director"><strong>Режиссер:</strong> ${movie.director}</p>
                <div class="movie-actions">
                    <button class="action-btn" onclick="toggleFavorite(${movie.id})">
                        <i class="fas fa-heart"></i> В избранное
                    </button>
                    <button class="action-btn" onclick="addToWatchlist(${movie.id})">
                        <i class="fas fa-plus"></i> К просмотру
                    </button>
                </div>
            </div>
        </div>
    `;
    
    movieDetailsModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeMovieDetailsModal() {
    movieDetailsModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Utility Functions
function getGenreName(genreCode) {
    const genres = {
        'action': 'Боевик',
        'comedy': 'Комедия',
        'drama': 'Драма',
        'horror': 'Ужасы',
        'sci-fi': 'Фантастика',
        'romance': 'Романтика',
        'thriller': 'Триллер'
    };
    return genres[genreCode] || genreCode;
}

function showMessage(message, type) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `${type}-message`;
    messageDiv.textContent = message;
    
    // Insert at the top of the main content
    const main = document.querySelector('.main');
    main.insertBefore(messageDiv, main.firstChild);
    
    // Remove message after 3 seconds
    setTimeout(() => {
        messageDiv.remove();
    }, 3000);
}

// Local Storage Functions
function saveMoviesToStorage() {
    localStorage.setItem('movieHubMovies', JSON.stringify(movies));
}

function loadMoviesFromStorage() {
    const savedMovies = localStorage.getItem('movieHubMovies');
    if (savedMovies) {
        movies = JSON.parse(savedMovies);
        currentFilteredMovies = [...movies];
    }
}

// Additional Features
function toggleFavorite(movieId) {
    const movie = movies.find(m => m.id === movieId);
    if (movie) {
        movie.isFavorite = !movie.isFavorite;
        showMessage(movie.isFavorite ? 'Добавлено в избранное!' : 'Удалено из избранного!', 'success');
        saveMoviesToStorage();
    }
}

function addToWatchlist(movieId) {
    const movie = movies.find(m => m.id === movieId);
    if (movie) {
        movie.inWatchlist = !movie.inWatchlist;
        showMessage(movie.inWatchlist ? 'Добавлено к просмотру!' : 'Удалено из списка просмотра!', 'success');
        saveMoviesToStorage();
    }
}

// Load movies from storage on page load
document.addEventListener('DOMContentLoaded', function() {
    loadMoviesFromStorage();
    displayMovies();
});

// Smooth scrolling for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add some CSS for action buttons
const style = document.createElement('style');
style.textContent = `
    .movie-actions {
        margin-top: 1rem;
        display: flex;
        gap: 1rem;
    }
    
    .action-btn {
        background: linear-gradient(45deg, #667eea, #764ba2);
        color: white;
        border: none;
        padding: 0.5rem 1rem;
        border-radius: 8px;
        cursor: pointer;
        transition: all 0.3s ease;
        font-size: 0.9rem;
    }
    
    .action-btn:hover {
        transform: translateY(-2px);
        box-shadow: 0 5px 15px rgba(102,126,234,0.3);
    }
    
    .action-btn i {
        margin-right: 0.5rem;
    }
`;
document.head.appendChild(style);
