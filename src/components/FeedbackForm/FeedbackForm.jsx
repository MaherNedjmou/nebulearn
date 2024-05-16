import { useState} from 'react'
import './FeedbackForm.css'
import { FaStar} from 'react-icons/fa'
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

const schema = yup.object({
  rating: yup.number().required("Please select a rating"),
  review: yup.string(),
})

const FeedbackForm = () => {
  const [rating, setRating] = useState(null)
  const [hover, setHover] = useState(null)

  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: yupResolver(schema)
  })

  const onSubmit = (data) => {
    console.log(data)
    reset()
    setRating(null)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className='feedback-form'>
      <div className='stars'>
        {[...Array(5)].map((star, i) => {
          const ratingValue = i + 1
          return (
            <label key={i} >
              <input
                type="radio"
                name="rating"
                value={ratingValue}
                {...register('rating')}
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
      {errors.rating && <p className='error'>{errors.rating.message}</p>}
      <textarea name="review" id="review" cols="30" rows="10" placeholder='Leave a feedback (optional)' {...register('review')}/>
      <input type="submit" value="Submit" />
    </form>
  )
}

export default FeedbackForm