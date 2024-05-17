import React from 'react'
import './FeedbackStudent.css'

const feedbacks = [
  {
    username: 'kette',
    stars: 5,
    content: 'I love it',
    date: '2022-01-01',
    time: '12:00'
  },
  {
    username: 'Eve',
    stars: 4,
    content: 'This is super good course for beginners',
    date: '2022-01-01',
    time: '12:00'
  },
  {
    username: 'jackSparrow',
    stars: 5,
    content: 'awesome course for beginners',
    date: '2022-01-01',
    time: '12:00'
  }
]
const FeedbackStudent = () => {
  return (
    <div className='feedbacks'>
      {feedbacks.map((feedback, index) => (
        <FeedbackCard key={index} {...feedback} />
      ))}
    </div>
  )
}

export default FeedbackStudent

function FeedbackCard({username, stars, content, date, time}) {
  return (
    <div className='feedback-card'>
      <img src="https://cdn-icons-png.flaticon.com/512/149/149071.png" />
      <div>
        <p>{username}</p>
        <p className='colored-span'>{stars} Stars</p>
      </div>
      <p>{content}</p>
      <p>Posted on {date} at {time}</p>
    </div>
  )
}