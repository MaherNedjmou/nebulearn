import React from 'react'
import './Feedback.css'
import FeedbackForm from '../../components/FeedbackForm/FeedbackForm'
import FeedbackStudent from '../../components/FeedbackStudent/FeedbackStudent'

const Feedback = () => {
  return (
    <div className='feedback-page'>
        <FeedbackForm />
        <FeedbackStudent />
    </div>
    
  )
}

export default Feedback