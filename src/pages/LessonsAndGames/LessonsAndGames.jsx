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
    estimated_duration: '5',
    content: "../../src/assets/pdfs/RE4.pdf"
  },
  {
    key:'2',
    type: 'game',
    createdTime: '2024-04-25',
    title: 'Quiz Invaders',
    score: 'highScore',
    content: '../../src/Quiz-Invaders/quiz_invaders.html'
  },
  {
    key:'3',
    type: 'lesson',
    createdTime: '2024-04-30',
    title: 'Java Fundamentals',
    estimated_duration: '12',
    content: '../../src/assets/pdfs/computer_memory.pdf'
  },
  {
    key:'4',
    type: 'lesson',
    createdTime: '2023-05-05',
    title: 'introduction',
    estimated_duration: '1',
    content: '../../src/assets/pdfs/RE4.pdf'
  },
  {
    key:'5',
    type: 'game',
    createdTime: '2024-05-10',
    title: 'Crashing ship',
    score: 'highScoreShip',
    content: '../../src/Crashing-Ship/crashing_ship.html'
  }
];


const LessonsAndGames = () => {
  const [enrolled, setEnrolled] = useState(true);     // HADI USESTATE TA3 enroll 

  const [unlockedIndex, setUnlockedIndex] = useState(() => {
    const storedIndex = sessionStorage.getItem('unlockedIndex');
    return storedIndex ? parseInt(storedIndex) : 0;
  });

  const [completedIndexes, setCompletedIndexes] = useState(() => {
    const storedIndexes = sessionStorage.getItem('completedIndexes');
    return storedIndexes ? JSON.parse(storedIndexes) : [];
  });


  lessonsAndGamesData.sort((a, b) => new Date(a.createdTime) - new Date(b.createdTime));
  
  const handleItemCompletion = (completedItemIndex) => {
    if (enrolled) {       // HADI BCH TCHOUF KOUn ENROLL ta3tih la main bch ydébloqui
      if (completedItemIndex === unlockedIndex && !completedIndexes.includes(completedItemIndex)) {
        setUnlockedIndex(unlockedIndex + 1);
        setCompletedIndexes([...completedIndexes, completedItemIndex]);
      }
    }
    sessionStorage.setItem('unlockedIndex', enrolled ? unlockedIndex + 1 : 0);      // KOUN mahouch enroll traj3ou tjrs l index 0
    sessionStorage.setItem('completedIndexes', JSON.stringify([...completedIndexes, completedItemIndex]));
  };
  
  
  
  

  return (
    <div className="lessons-and-games">
      <div className='content-section'>
        <ul>
          {lessonsAndGamesData.map((item, index) => (
            <li key={item.createdTime} className={!enrolled || (index > unlockedIndex && !completedIndexes.includes(index - 1)) ? 'locked-item' : ''}>    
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
// import { useParams } from 'react-router-dom';
// import Game from '../../components/Game/Game'
// import axiosInstance from '../../utils/axiosInstance';
// import './LessonsAndGames.css'

// const LessonsAndGames = ({content}) => {
//   const [content1, setContent] = useState([]);
//   const [userRole, setUserRole] = useState('');
//   const [unlockedIndex, setUnlockedIndex] = useState(-1);    // 0
//   const [completedIndexes, setCompletedIndexes] = useState([]);
//   const { id } = useParams();


//   const [enrolled, setEnrolled] = useState(false);


//   useEffect(() => {
//     fetchUnlockedContent();
//   }, [id]);

//   const fetchUnlockedContent = async () => {
//     try {
//       const result = await axiosInstance.get('role');
//       setUserRole(result.data.role);

//       const responseStatus = await axiosInstance.get(`checkEnrollment/${id}`);
//       setEnrolled(responseStatus.data.enrolled);
//       console.log(responseStatus.data.enrolled);

//       const response = await axiosInstance.get(`content/${id}/`);
//       const unlockedContent = response.data;
//       setContent(unlockedContent);
      
//       if (unlockedContent.length >= 0) {       // >0
//         setUnlockedIndex(unlockedContent.length );
//       } 

//       const completedIndexes = unlockedContent.map((content, index) => index);
//       setCompletedIndexes(completedIndexes);

//       sessionStorage.setItem('unlockedIndex', unlockedContent.length - 1);
//       sessionStorage.setItem('completedIndexes', JSON.stringify(completedIndexes));
//     } catch (error) {
//       console.error('Erreur lors de la récupération des contenus débloqués:', error);
//     }
//   };

//   const handleItemCompletion = async (completedItemIndex, contentType, contentId) => {
//     try {
//       await axiosInstance.post(`${id}/completion/${contentId}/`, { content_type: contentType }); 

//       // if (userRole === 'student'){
//       //   setUnlockedIndex(0)
//       // }

//       if (completedItemIndex === unlockedIndex && !completedIndexes.includes(completedItemIndex)) {
//         setUnlockedIndex(unlockedIndex + 1);
//       }

//       const updatedCompletedIndexes = [...completedIndexes, completedItemIndex];
//       setCompletedIndexes(updatedCompletedIndexes);

//       sessionStorage.setItem('unlockedIndex', unlockedIndex + 1);
//       sessionStorage.setItem('completedIndexes', JSON.stringify(updatedCompletedIndexes));
//     } catch (error) {
//       console.error('Erreur lors de la mise à jour de la progression:', error);
//     }
//   };

//   return (
//     <div className="lessons-and-games">
//       <div className='content-section'>
//         <ul>
//           {content.map((item, index) => (
//             <li key={item.addedDate} className={index > unlockedIndex ? 'locked-item' : ''}>
//               {item.type === 'Lesson' ? 
//                 <Lesson {...item} onComplete={() => handleItemCompletion(index, 'Lesson', item.id)} index={index}/> : 
//                 <Game {...item} onComplete={() => handleItemCompletion(index, 'Game', item.id)} index={index}/>
//               }
//             </li>
//           ))}
//         </ul>
//       </div>
//     </div>
//   )
// }

// export default LessonsAndGames;
