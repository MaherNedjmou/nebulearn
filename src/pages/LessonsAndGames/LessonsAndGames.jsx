import React from 'react'
import Lesson from '../../components/LessonCard/Lesson'
import Game from '../../components/Game/Game'
import './LessonsAndGames.css'

const LessonsAndGames = () => {
  
  return (
    <div className="lessons-and-games">
      <h2>Lessons</h2>
      <div className='lessons-section'>
        <Lesson/>
        <Lesson/>
        <Lesson/>
      </div>
      <h2>Games</h2>
      <div className='games-section'>
        <Game/>
        <Game/>
        <Game/>
      </div>
    </div>
  )
}

export default LessonsAndGames



// import React from 'react';
// import Lesson from '../../components/LessonCard/Lesson';
// import Game from '../../components/Game/Game';
// import './LessonsAndGames.css';

// const LessonsAndGames = ({lessons}) => {
  
//   return (
//     <div className="lessons-and-games">
//       <h2>Lessons</h2>
//       <div className='lessons-section'>
//         {lessons.map((lesson, index) => (
//           <Lesson key={index} title={lesson.title} content={lesson.content} />
//         ))}
//       </div>
//       <h2>Games</h2>
//       <div className='games-section'>
//         <Game />
//       </div>
//     </div>
//   );
// };

// export default LessonsAndGames;
