import { useState, useEffect } from 'react';
import Lesson from '../../components/LessonCard/Lesson'
import Game from '../../components/Game/Game'
import './LessonsAndGames.css'

const lessonsAndGamesData = [
  {
    key:'1',
    type: 'lesson',
    createdTime: '2024-04-20', 
    title: 'variables and operators',
    estimatedTime: '5 min',
    order: 2,
    content: 'This is the content of Lesson 1.'
  },
  {
    key:'2',
    type: 'game',
    createdTime: '2024-04-25',
    title: 'code quizz',
    estimatedTime: '5 min',
    order: 3,
    content: 'This is the content of Game 1.'
  },
  {
    key:'3',
    type: 'lesson',
    createdTime: '2024-04-30',
    title: 'Java Fundamentals',
    estimatedTime: '12 min',
    order: 4,
    content: 'This is the content of Lesson 2.'
  },
  {
    key:'4',
    type: 'lesson',
    createdTime: '2023-05-05',
    title: 'introduction',
    estimatedTime: '1 min',
    order: 1,
    content: 'This is the content of Lesson 3.'
  }
];


const LessonsAndGames = () => {
  const [unlockedIndex, setUnlockedIndex] = useState(0);
  const [completedIndexes, setCompletedIndexes] = useState([]);


  lessonsAndGamesData.sort((a, b) => new Date(a.createdTime) - new Date(b.createdTime));
  
  const handleItemCompletion = (completedItemIndex) => {
    if (completedItemIndex === unlockedIndex && !completedIndexes.includes(completedItemIndex)) {
      setUnlockedIndex(unlockedIndex + 1);
      setCompletedIndexes([...completedIndexes, completedItemIndex]);
    }
  };
  
  
  

  return (
    <div className="lessons-and-games">
      <div className='content-section'>
        <ul>
          {lessonsAndGamesData.map((item, index) => (
            <li key={item.createdTime} className={index > unlockedIndex && !completedIndexes.includes(index - 1) ? 'locked-item' : ''}>
              {item.type === 'lesson' ? 
              <Lesson {...item} onComplete={handleItemCompletion} index={index}/> : 
              <Game {...item} onComplete={handleItemCompletion} index={index}/>}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default LessonsAndGames






// import { useState, useEffect } from 'react';
// import Lesson from '../../components/LessonCard/Lesson'
// import Game from '../../components/Game/Game'
// import './LessonsAndGames.css'



// const LessonsAndGames = ({lessons}) => {

//   const [completedItems, setCompletedItems] = useState([]);
//   lessonsAndGamesData.sort((a, b) => new Date(a.createdTime) - new Date(b.createdTime));

//   const isCompleted = (item) => {
//     return completedItems.some((completedItem) => completedItem.key === item.key);
//   }
  

//   return (
//     <div className="lessons-and-games">
//       <div className='content-section'>
//         <ul>
//           {lessons.map((item, index) => (
//             <li key={item.createdTime} className={index === 0 || isCompleted(item) ? '' : 'locked-item'}>
//               {item.type === 'lesson' ? <Lesson {...item} /> : <Game {...item}/>}
//             </li>
//           ))}
//         </ul>
//       </div>
//     </div>
//   )
// }

// export default LessonsAndGames