import { useState, useEffect } from 'react'
import './Feedback.css'
import FeedbackForm from '../../components/FeedbackForm/FeedbackForm'
import FeedbackStudent from '../../components/FeedbackStudent/FeedbackStudent'
import { useParams } from 'react-router-dom'
import axiosInstance from '../../utils/axiosInstance';

const Feedback = () => {
  const [isEnrolled] = useState(true)
  // const [userRole] = useState('student')
  const [userRole, setUserRole] = useState('');
  const [enrolled, setEnrolled] = useState(false);
  const { id } = useParams();

  useEffect(() => {
    const getUserRole = async () => {
      try {
        const responseRole = await axiosInstance.get('role');
        setUserRole(responseRole.data.role);

        const responseStatus = await axiosInstance.get(`checkEnrollment/${id}`);
        setEnrolled(responseStatus.data.enrolled);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
    getUserRole();
  }, [id]);

  return (
    <div className='feedback-page'>
        {enrolled && userRole === 'student' && <FeedbackForm />}
        <FeedbackStudent />
    </div> 
  )
}

export default Feedback