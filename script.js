const API_URL = 'http://localhost:3000/movies';

const movieListDiv = document.getElementById('movie-list');
const searchInput = document.getElementById('search-input');
const form = document.getElementById('add-movie-form');
let allMovies = [];

function renderMovies(moviesToDisplay) {
  movieListDiv.innerHTML = '';
  if (moviesToDisplay.length === 0) {
    movieListDiv.innerHTML = '<p>No movies found matching your criteria.</p>';
    return;
  }
  moviesToDisplay.forEach(movie => {
    const movieElement = document.createElement('div');
    movieElement.classList.add('movie-item');
    movieElement.innerHTML = `
      <p><strong>${movie.title}</strong> (${movie.year}) - ${movie.genre}</p>
      <button onclick="editMoviePrompt('${movie.id}', '${movie.title}', ${movie.year}, '${movie.genre}')">Edit</button>
      <button onclick="deleteMovie('${movie.id}')">Delete</button>
    `;
    movieListDiv.appendChild(movieElement);
  });
}

function fetchMovies() {
  fetch(API_URL)
    .then(response => response.json())
    .then(movies => {
      allMovies = movies;
      renderMovies(allMovies);
    })
    .catch(error => console.error('Error fetching movies:', error));
}
fetchMovies();

searchInput.addEventListener('input', function() {
  const searchTerm = searchInput.value.toLowerCase();
  const filteredMovies = allMovies.filter(movie => {
    return movie.title.toLowerCase().includes(searchTerm) ||
           movie.genre.toLowerCase().includes(searchTerm);
  });
  renderMovies(filteredMovies);
});

form.addEventListener('submit', function(event) {
  event.preventDefault();
  const newMovie = {
    title: document.getElementById('title').value,
    genre: document.getElementById('genre').value,
    year: parseInt(document.getElementById('year').value)
  };
  fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(newMovie),
  })
  .then(response => response.json())
  .then(() => {
    form.reset();
    fetchMovies();
  });
});

// EDIT
function editMoviePrompt(id, currentTitle, currentYear, currentGenre) {
  const newTitle = prompt('Enter new Title:', currentTitle);
  const newYear = prompt('Enter new Year:', currentYear);
  const newGenre = prompt('Enter new Genre:', currentGenre);

  if (newTitle && newYear && newGenre) {
    updateMovie(id, {
      title: newTitle,
      year: parseInt(newYear),
      genre: newGenre
    });
  }
}

function updateMovie(id, updatedMovieData) {
  fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updatedMovieData),
  })
  .then(() => fetchMovies());
}

// DELETE
function deleteMovie(id) {
  fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  })
  .then(() => fetchMovies());
}
