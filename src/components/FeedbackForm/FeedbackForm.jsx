import { useState} from 'react'
import './FeedbackForm.css'
import { FaStar} from 'react-icons/fa'
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

const FeedbackForm = () => {
  const [rating, setRating] = useState(null)
  const [hover, setHover] = useState(null)
  return (
    <form action="" className='feedback-form'>
      <div className='stars'>
        {[...Array(5)].map((star, i) => {
          const ratingValue = i + 1
          return (
            <label key={i} >
              <input
                type="radio"
                name="rating"
                value={ratingValue}
                onClick={() => setRating(ratingValue)}
              />
              <FaStar
                className='star'
                size={ 35 }
                color={ratingValue <= (hover || rating) ? '#ffc107' : '#e4e5e9'}
                onMouseEnter={() => setHover(ratingValue)}
                onMouseLeave={() => setHover(null)}
              />
            </label>
          )
        })}
      </div>
      <textarea name="review" id="review" cols="30" rows="10" placeholder='Leave a feedback (optional)' />
      <input type="submit" value="Submit" />
    </form>
  )
}

export default FeedbackForm