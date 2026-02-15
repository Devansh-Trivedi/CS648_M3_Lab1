let movies = ['Inception', 'Cats', 'Interstellar', 'Movie 43', 'Coco'];
const moviesILike = ['The Dark Knight', 'Toy Story', 'Avatar'];

const badIndexes = movies
  .map((m, i) => (m === 'Cats' || m === 'Movie 43' ? i : -1))
  .filter((i) => i !== -1);

badIndexes.forEach((idx, j) => (movies[idx] = moviesILike[j]));

console.log('Bad indexes:', badIndexes);
console.log('Updated movies:', movies);
