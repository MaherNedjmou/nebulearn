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
    content: 'This is the content of Lesson 1.'
  },
  {
    key:'2',
    type: 'game',
    createdTime: '2024-04-25',
    title: 'code quizz',
    estimatedTime: '5 min',
    content: 'This is the content of Game 1.'
  },
  {
    key:'3',
    type: 'lesson',
    createdTime: '2024-04-30',
    title: 'Java Fundamentals',
    estimatedTime: '12 min',
    content: 'This is the content of Lesson 2.'
  },
  {
    key:'4',
    type: 'lesson',
    createdTime: '2023-05-05',
    title: 'introduction',
    estimatedTime: '1 min',
    content: 'This is the content of Lesson 3.'
  }
];


const LessonsAndGames = () => {
  const [unlockedIndex, setUnlockedIndex] = useState(() => {
    // Check local storage for unlockedIndex (initial value)
    const storedIndex = localStorage.getItem('unlockedIndex');
    return storedIndex ? parseInt(storedIndex) : 0;
  });

  const [completedIndexes, setCompletedIndexes] = useState(() => {
    // Check local storage for completedIndexes (initial value)
    const storedIndexes = localStorage.getItem('completedIndexes');
    return storedIndexes ? JSON.parse(storedIndexes) : [];
  });


  lessonsAndGamesData.sort((a, b) => new Date(a.createdTime) - new Date(b.createdTime));
  
  const handleItemCompletion = (completedItemIndex) => {
    if (completedItemIndex === unlockedIndex && !completedIndexes.includes(completedItemIndex)) {
      setUnlockedIndex(unlockedIndex + 1);
      setCompletedIndexes([...completedIndexes, completedItemIndex]);
    }
    localStorage.setItem('unlockedIndex', unlockedIndex + 1);
    localStorage.setItem('completedIndexes', JSON.stringify([...completedIndexes, completedItemIndex]));      //FOR NOW LOCALSTORAGE ==> mba3ad ndirou API ENDPOINT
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