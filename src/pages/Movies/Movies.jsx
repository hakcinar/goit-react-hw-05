import React from 'react';
import { getMovieBySearch } from '../../api';
import { useState } from 'react';
import { Link } from 'react-router';
import styles from './Movies.module.css';
const Movies = () => {
  const [queryResult, setQueryResult] = useState(null);

  const handleSubmit = event => {
    event.preventDefault();
    const query = event.target.elements[0].value;
    getMovieBySearch(query).then(data => setQueryResult(data));
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input className={styles.searchInput} type="text" placeholder="Search movies..." />
        <button className={styles.searchButton} type="submit">Search</button>
      </form>
      {queryResult && (
        <div>
          {queryResult.results.length > 0 ? (
            <ul className={styles.movieList}>
              {queryResult.results.map(movie => (
                <li key={movie.id}>
                  <Link to={`/movies/${movie.id}`}>{movie.title}</Link>
                </li>
              ))}
            </ul>
          ) : (
            <p>No movies found for your search.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default Movies;
