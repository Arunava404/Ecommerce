import React from 'react'
import Rating from './Rating'
import { useState } from 'react';

const RatingMain = () => {
    const [foodRating,setFoodRating]=useState(0);
    const[serviceRating,setServiceRating]=useState(0);

    const average=foodRating && serviceRating?
    (foodRating+serviceRating)/2:0;

  return (
    <div>
           <h2>Star Rating App </h2>
           <h3>food</h3>
        <Rating max={5} onRate={setFoodRating}/>
         <p>you rated {foodRating}</p>
        <h3>service</h3>
        <Rating max={5} onRate={setServiceRating}/>
        <p>you rated {serviceRating}</p>
        <p></p>
    </div>
  )
}

export default RatingMain