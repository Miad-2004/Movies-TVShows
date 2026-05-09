const apiKey = '7ab4de692061f3e7adec7fdfed55e0ef';
let currentPage = 1;
const genreIds = {
    all: '',
    drama: '18',
    comedy: '35',
    action: '28',
    'sci-fi': '878',
    thriller: '53'
};

// Fetch movies when the page loads
document.addEventListener('DOMContentLoaded', function () {
    fetchMovies('all');  // Display all movies by default

    // Automatically scroll to top to view filters and movies
    window.scrollTo(0, 0);  // This will scroll the page to the top
});

// Event listener for filter buttons
document.querySelectorAll('.filter-btn').forEach(button => {
    button.addEventListener('click', function () {
        const category = this.id;
        hideMovieDetails(); // Hide movie details when a filter is selected
        fetchMovies(category); // Fetch movies based on category
    });
});

// Event listener for search button
document.getElementById('searchButton').addEventListener('click', function () {
    const movieSearch = document.getElementById('movieSearch').value.trim();
    if (movieSearch === '') {
        alert('Please enter a movie or TV show name');
        return;
    }
    searchMovies(movieSearch); // Fetch movies based on search input
    scrollToSearchResults(); // Scroll to the search results section
});

// Event listener for keyup on search input
document.getElementById('movieSearch').addEventListener('keyup', function () {
    const movieSearch = document.getElementById('movieSearch').value.trim();
    if (movieSearch !== '') {
        searchMovies(movieSearch); // Fetch movies based on search input
        scrollToSearchResults(); // Scroll to the search results section
    }
});

// Function to fetch movies based on category or search query
function fetchMovies(category) {
    let url = `https://api.themoviedb.org/3/discover/movie?api_key=${apiKey}&language=en&sort_by=popularity.desc&page=${currentPage}`;

    if (category !== 'all') {
        url += `&with_genres=${genreIds[category]}`;
    }

    fetch(url)
        .then(response => {
            if (!response.ok) {  // Check if response is successful
                throw new Error('Failed to fetch data from server');
            }
            return response.json();
        })
        .then(data => {
            displayMovies(data.results); // Display movies in grid
        })
        .catch(error => {
            console.error('Error fetching movies:', error);
            displayErrorMessage('An error occurred while fetching the data. Please check your internet connection or try again later.');
        });
}

// Function to search movies based on query
function searchMovies(query) {
    const url = `https://api.themoviedb.org/3/search/multi?api_key=${apiKey}&query=${query}&language=en`;

    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error('Failed to fetch data from server');
            }
            return response.json();
        })
        .then(data => {
            displayMovies(data.results); // Display search results
        })
        .catch(error => {
            console.error('Error searching for movies or TV shows:', error);
            displayErrorMessage('An error occurred while fetching the data. Please check your internet connection or try again later.');
        });
}

// Function to display movies in the grid
function displayMovies(movies) {
    const movieGrid = document.getElementById('movieGrid');
    movieGrid.innerHTML = '';

    if (movies && movies.length > 0) {
        movies.forEach(movie => {
            const movieCard = document.createElement('div');
            movieCard.classList.add('movie-card');
            movieCard.innerHTML = `
                <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" alt="${movie.title || movie.name}">
                <p>${movie.title || movie.name}</p>
            `;
            movieCard.addEventListener('click', function () {
                displayMovieDetails(movie); // Display movie details when clicked
                scrollToMovieDetails(); // Automatically scroll to movie details
            });

            movieGrid.appendChild(movieCard);
        });
    } else {
        movieGrid.innerHTML = '<p>No movies found</p>';
    }
}

// Function to display movie details in the bottom section
function displayMovieDetails(movie) {
    const movieDetails = document.getElementById('movieDetails');
    movieDetails.style.display = 'block'; // Show movie details section

    document.getElementById('movieTitle').innerText = `Title: ${movie.title || movie.name}`;
    document.getElementById('movieOverview').innerText = `Overview: ${movie.overview || 'No overview available'}`;
    document.getElementById('movieReleaseDate').innerText = `Release Date: ${movie.release_date || movie.first_air_date}`;
    document.getElementById('movieGenre').innerText = `Genres: ${movie.genre_ids ? movie.genre_ids.join(', ') : 'N/A'}`;
    document.getElementById('movieRating').innerText = `Rating: ${movie.vote_average || 'N/A'}`;

    const imagePath = movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : 'https://via.placeholder.com/300x450';
    document.getElementById('movieImage').src = imagePath;
}

// Function to hide movie details when a filter is applied
function hideMovieDetails() {
    const movieDetails = document.getElementById('movieDetails');
    movieDetails.style.display = 'none';  // Hide movie details when changing filters
}

// Function to display error message on the page
function displayErrorMessage(message) {
    const movieGrid = document.getElementById('movieGrid');
    movieGrid.innerHTML = `<p style="color: red; text-align: center;">${message}</p>`;  // Display error in red
}

// Scroll to movie details section
function scrollToMovieDetails() {
    const movieDetails = document.getElementById('movieDetails');
    movieDetails.scrollIntoView({ behavior: 'smooth' }); // Smooth scroll to movie details section
}

// Scroll to the search results section
function scrollToSearchResults() {
    const movieGrid = document.getElementById('movieGrid');
    movieGrid.scrollIntoView({ behavior: 'smooth' }); // Smooth scroll to movie grid with results
}

// Load more movies functionality
document.getElementById('loadMoreBtn').addEventListener('click', function () {
    currentPage++;
    fetchMovies('all');
});

// Clear all movies and reset search box
document.getElementById('clearBtn').addEventListener('click', function () {
    const movieGrid = document.getElementById('movieGrid');
    movieGrid.innerHTML = '';
    document.getElementById('movieSearch').value = '';
    document.getElementById('movieDetails').style.display = 'none'; // Hide movie details when clearing
});