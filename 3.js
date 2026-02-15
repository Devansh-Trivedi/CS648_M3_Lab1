const movies = new Array(5);

movies[0] = 'Inception';
movies[1] = 'Interstellar';
movies[2] = 'The Dark Knight';
movies[3] = 'Spider-Man';
movies[4] = 'Toy Story';

movies.splice(2, 0, 'Avatar');

console.log(movies.length);
