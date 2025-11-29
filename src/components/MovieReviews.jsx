import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { getMovieReviews } from '../api';

const MovieReviews = () => {
  const { movieId } = useParams();
  const [reviews, setReviews] = useState();
  useEffect(() => {
    getMovieReviews(movieId).then(data => setReviews(data));
  }, [movieId]);
  return (
    <div >
      {reviews && reviews.results.length > 0 ? (
        reviews.results.map(review => (
          <div key={review.id}>
            <h3>Author: {review.author}</h3>
            <p>{review.content}</p>
          </div>
        ))
      ) : (
        <p>No reviews available for this movie.</p>
      )}
    </div>
  );
};

export default MovieReviews;
