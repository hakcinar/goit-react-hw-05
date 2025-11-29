import React, { useState } from 'react';
import { useEffect } from 'react';
import { getTrendMovies } from '../../api';
import { Link } from 'react-router';
import styles from './Home.module.css';

const Home = () => {
  const [movies, setMovies] = useState([]);
  useEffect(() => {
    getTrendMovies().then(data => setMovies(data.results));
  }, [movies]);
  return (
    <div className={styles.homeContainer}>
      <h2>Trending Today</h2>
      <ul className={styles.homeList}>
        {movies.map(movie => (
          <li key={movie.id}>
            <Link to={`/movies/${movie.id}`}>{movie.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Home;
