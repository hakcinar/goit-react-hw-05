import React, { useEffect, useState } from 'react';
import { Link, Outlet, useParams } from 'react-router';
import { getMovieById } from '../../api';
import { IoIosArrowRoundBack } from 'react-icons/io';
import styles from './MovieDetail.module.css';

const MovieDetail = () => {
  const [movieDetail, setMovieDetail] = useState();
  const { movieId } = useParams();
  useEffect(() => {
    getMovieById(movieId).then(data => setMovieDetail(data));
  }, [movieId]);
  const goBackButtonHandler = () => {
    if (window.history.state && window.history.state.idx > 0) {
      window.history.back();
    } else {
      window.location.href = '/movies';
    }
  };

  return (
    <div>
      <button className={styles.goBackButton} onClick={goBackButtonHandler}>
        <IoIosArrowRoundBack />
        Go Back
      </button>
      {movieDetail && (
        <div className={styles.movieDetailContainer}>
          <img
            src={`https://image.tmdb.org/t/p/w500${movieDetail.poster_path}`}
            alt={movieDetail.title}
          />
          <div className={styles.movieDetailArea}>
            <h1>{movieDetail.title}</h1>
            <p>User Score: {movieDetail.vote_average}</p>
            <h3>Overview</h3>
            <p>{movieDetail.overview}</p>
            <h3>Genres</h3>
            <p>{movieDetail.genres.map(genre => genre.name).join(' ')}</p>
          </div>
        </div>
      )}
      <hr />
      <div className={styles.additionalInfo}>
        <p>Additional information</p>
        <ul>
          <li>
            <Link to={`/movies/${movieId}/cast`}>Cast</Link>
          </li>
          <li>
            <Link to={`/movies/${movieId}/reviews`}>Reviews</Link>
          </li>
        </ul>
        <hr />
        <Outlet />
      </div>
    </div>
  );
};

export default MovieDetail;
