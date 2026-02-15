const movies = [
  'Inception',
  'Interstellar',
  'The Dark Knight',
  'Spider-Man',
  'Toy Story',
  'Avatar',
  'Coco',
];

for (let movie of [...movies].sort()) {
  console.log(movie);
}
