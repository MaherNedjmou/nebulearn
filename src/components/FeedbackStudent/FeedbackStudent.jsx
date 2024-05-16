import React from 'react'
import './FeedbackStudent.css'

const FeedbackStudent = () => {
  return (
    <div className='feedbacks'>
      <FeedbackCard />
      <FeedbackCard />
      <FeedbackCard />
      <FeedbackCard />
    </div>
  )
}

export default FeedbackStudent

function FeedbackCard() {
  return (
    <div className='feedback-card'>
      <img src="https://cdn-icons-png.flaticon.com/512/149/149071.png" />
      <div>
        <p>Username</p>
        <p className='colored-span'>5 Stars</p>
      </div>
      <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Beatae, aut?</p>
      <p>Posted on 01/01/2022 at 12:23</p>
    </div>
  )
}