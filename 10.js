const moviesILike = [
  'Inception',
  'Interstellar',
  'The Dark Knight',
  'Spider-Man',
  'Toy Story',
  'Avatar',
  'Coco',
];
const leastFavMovies = ['Movie 43', 'Cats', 'Dragonball Evolution'];

const movies = moviesILike.concat(leastFavMovies).sort().reverse();

console.log(movies[movies.length - 1]);
