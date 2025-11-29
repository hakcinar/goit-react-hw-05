import axios from 'axios';

const getTrendMovies = async () => {
  const url = 'https://api.themoviedb.org/3/trending/movie/day';

  const options = {
    headers: {
      Authorization:
        'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI1YTY1MjAwZmYyYTI5Yzk0YjI0ODQyYjA5ZGY5MDMxOCIsIm5iZiI6MTc2MzQ1NDY0Mi4xNTM5OTk4LCJzdWIiOiI2OTFjMmViMmU3MTBhZGE3NTMwYjYyYTYiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.8arhV8HSNOnuebhMDqeL-_Szy8aPtS80atXHbFnydss',
    },
  };

  return axios
    .get(url, options)
    .then(response => response.data)
    .catch(err => console.error(err));
};
const getMovieById = async movieId => {
  const url = `https://api.themoviedb.org/3/movie/${movieId}`;
  const options = {
    headers: {
      Authorization:
        'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI1YTY1MjAwZmYyYTI5Yzk0YjI0ODQyYjA5ZGY5MDMxOCIsIm5iZiI6MTc2MzQ1NDY0Mi4xNTM5OTk4LCJzdWIiOiI2OTFjMmViMmU3MTBhZGE3NTMwYjYyYTYiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.8arhV8HSNOnuebhMDqeL-_Szy8aPtS80atXHbFnydss',
    },
  };
  return axios
    .get(url, options)
    .then(response => response.data)
    .catch(err => console.error(err));
};
const getMovieCredits = async movieId => {
  const url = `https://api.themoviedb.org/3/movie/${movieId}/credits`;
  const options = {
    headers: {
      Authorization:
        'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI1YTY1MjAwZmYyYTI5Yzk0YjI0ODQyYjA5ZGY5MDMxOCIsIm5iZiI6MTc2MzQ1NDY0Mi4xNTM5OTk4LCJzdWIiOiI2OTFjMmViMmU3MTBhZGE3NTMwYjYyYTYiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.8arhV8HSNOnuebhMDqeL-_Szy8aPtS80atXHbFnydss',
    },
  };
  return axios
    .get(url, options)
    .then(response => response.data)
    .catch(err => console.error(err));
};
const getMovieReviews = async movieId => {
  const url = `https://api.themoviedb.org/3/movie/${movieId}/reviews`;
  const options = {
    headers: {
      Authorization:
        'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI1YTY1MjAwZmYyYTI5Yzk0YjI0ODQyYjA5ZGY5MDMxOCIsIm5iZiI6MTc2MzQ1NDY0Mi4xNTM5OTk4LCJzdWIiOiI2OTFjMmViMmU3MTBhZGE3NTMwYjYyYTYiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.8arhV8HSNOnuebhMDqeL-_Szy8aPtS80atXHbFnydss',
    },
  };
  return axios
    .get(url, options)
    .then(response => response.data)
    .catch(err => console.error(err));
};
const getMovieBySearch = async query => {
  const url = `https://api.themoviedb.org/3/search/movie?query=${query}`;
  const options = {
    headers: {
      Authorization:
        'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI1YTY1MjAwZmYyYTI5Yzk0YjI0ODQyYjA5ZGY5MDMxOCIsIm5iZiI6MTc2MzQ1NDY0Mi4xNTM5OTk4LCJzdWIiOiI2OTFjMmViMmU3MTBhZGE3NTMwYjYyYTYiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.8arhV8HSNOnuebhMDqeL-_Szy8aPtS80atXHbFnydss',
    },
  };
  return axios
    .get(url, options)
    .then(response => response.data)
    .catch(err => console.error(err));
};
export {
  getTrendMovies,
  getMovieById,
  getMovieCredits,
  getMovieReviews,
  getMovieBySearch,
};
