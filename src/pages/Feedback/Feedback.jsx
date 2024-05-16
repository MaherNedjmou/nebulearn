import { useState } from 'react'
import './Feedback.css'
import FeedbackForm from '../../components/FeedbackForm/FeedbackForm'
import FeedbackStudent from '../../components/FeedbackStudent/FeedbackStudent'

const Feedback = () => {
  const [isEnrolled] = useState(true)
  const [userRole] = useState('student')

  return (
    <div className='feedback-page'>
        {isEnrolled && userRole === 'student' && <FeedbackForm />}
        <FeedbackStudent />
    </div>
    
  )
}

export default Feedback