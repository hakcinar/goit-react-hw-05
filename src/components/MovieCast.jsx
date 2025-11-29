import { useParams } from 'react-router';
import React, { useEffect, useState } from 'react';
import { getMovieCredits } from '../api';
const MovieCast = () => {
  const { movieId } = useParams();

  const [movieCast, setMovieCast] = useState();
  useEffect(() => {
    getMovieCredits(movieId).then(data => setMovieCast(data));
  }, [movieId]);
  console.log(movieCast);
  return (
    <div>
      {movieCast &&
        movieCast.cast.map(castMember => (
          <div key={castMember.cast_id}>
            <p>{castMember.name}</p>
            <p>Character: {castMember.character}</p>
            <img
              src={
                castMember.profile_path
                  ? `https://image.tmdb.org/t/p/w200${castMember.profile_path}`
                  : 'https://via.placeholder.com/200x300?text=No+Image'
              }
              alt={castMember.name}
            />
          </div>
        ))}
    </div>
  );
};

export default MovieCast;
