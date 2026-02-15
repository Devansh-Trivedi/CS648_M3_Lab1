const movies = [
  'Inception',
  'Interstellar',
  'The Dark Knight',
  'Spider-Man',
  'Toy Story',
  'Avatar',
  'Coco',
];
const leastFavMovies = ['Movie 43', 'Cats', 'Dragonball Evolution'];

console.log('Movies I like:\n');
for (let movie of movies) console.log(movie);

console.log('\nMovies I regret watching:\n');
for (let movie of leastFavMovies) console.log(movie);
