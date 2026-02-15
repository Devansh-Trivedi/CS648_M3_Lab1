const movies = [
  ['Inception', 1],
  ['Interstellar', 2],
  ['The Dark Knight', 3],
  ['Spider-Man', 4],
  ['Toy Story', 5],
];

const namesOnly = movies.flat().filter((x) => typeof x === 'string');

console.log(namesOnly);
