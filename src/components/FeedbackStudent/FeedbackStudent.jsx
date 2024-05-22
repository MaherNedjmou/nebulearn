// import React from 'react'
// import './FeedbackStudent.css'

// const feedbacks = [
//   {
//     username: 'kette',
//     stars: 5,
//     content: 'I love it',
//     date: '2022-01-01',
//     time: '12:00'
//   },
//   {
//     username: 'Eve',
//     stars: 4,
//     content: 'This is super good course for beginners',
//     date: '2022-01-01',
//     time: '12:00'
//   },
//   {
//     username: 'jackSparrow',
//     stars: 5,
//     content: 'awesome course for beginners',
//     date: '2022-01-01',
//     time: '12:00'
//   }
// ]
// const FeedbackStudent = () => {
//   return (
//     <div className='feedbacks'>
//       {feedbacks.map((feedback, index) => (
//         <FeedbackCard key={index} {...feedback} />
//       ))}
//     </div>
//   )
// }

// export default FeedbackStudent

// function FeedbackCard({username, stars, content, date, time}) {
//   return (
//     <div className='feedback-card'>
//       <img src="https://cdn-icons-png.flaticon.com/512/149/149071.png" />
//       <div>
//         <p>{username}</p>
//         <p className='colored-span'>{stars} Stars</p>
//       </div>
//       <p>{content}</p>
//       <p>Posted on {date} at {time}</p>
//     </div>
//   )
// }













import React, { useState, useEffect } from 'react';
import axios from 'axios'; 
import './FeedbackStudent.css';
import { useParams } from 'react-router-dom';

const FeedbackStudent = () => {
  const { id } = useParams();
  const [feedbacks, setFeedbacks] = useState([]);

  useEffect(() => {
    const fetchFeedbacks = async () => {
      try {
        const response = await axios.get(`http://127.0.0.1:8000/users/multi/get-feedbacks/${id}/`); 
        setFeedbacks(response.data);
      } catch (error) {
        console.log('Failed to load feedbacks');
      }
    };

    fetchFeedbacks();
  }, []);

  return (
    <div className='feedbacks'>
      {feedbacks.map((feedback, index) => (
        <FeedbackCard key={index} {...feedback} />
      ))}
    </div>
  );
};

export default FeedbackStudent;

function FeedbackCard({ profile_image, username, rating, comment, date, time }) {
  return (
    <div className='feedback-card'>
      <img src={profile_image? profile_image : "https://cdn-icons-png.flaticon.com/512/149/149071.png"} alt="User Avatar" />
      <div>
        <p>{username}</p>
        <p className='colored-span'>{rating} Stars</p>
      </div>
      <p>{comment}</p>
      <p>Posted on {date} at {time}</p>
    </div>
  );
}
