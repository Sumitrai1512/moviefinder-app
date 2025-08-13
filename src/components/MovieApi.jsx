const API_TOKEN =
  "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI4YzQxZTdhYzk1NzJjZTllNTY4NGEwN2IyMzA5MGEyMSIsIm5iZiI6MTc1NDkyNzQzMy44ODEsInN1YiI6IjY4OWExMTQ5ZGQ3NDU1MjY2NDZkNzA2OCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ._YS0YTyMJZj6wF4BLsh6n4A_8SuypRPtCaFH0BQYIsM";

const options = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${API_TOKEN}`,
  },
};

export async function fetchPopular(limit = 20) {
  const res = await fetch(
    `https://api.themoviedb.org/3/movie/popular?language=en-US&page=1`,
    options
  );
  if (!res.ok) throw new Error("Failed to load popular movies");
  const data = await res.json();
  return data.results.slice(0, limit).map(formatMovie);
}

export async function searchMovies(query, limit = 20) {
  const res = await fetch(
    `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(
      query
    )}&include_adult=false&language=en-US&page=1`,
    options
  );
  if (!res.ok) throw new Error("Failed to search movies");
  const data = await res.json();
  return data.results.slice(0, limit).map(formatMovie);
}

function formatMovie(m) {
  return {
    id: m.id,
    title: m.title,
    year: m.release_date ? m.release_date.split("-")[0] : "N/A",
    poster: m.poster_path
      ? `https://image.tmdb.org/t/p/w342${m.poster_path}`
      : "",
  };
}
