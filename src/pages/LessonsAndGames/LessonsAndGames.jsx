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
    title: 'Flappy Fox ☺',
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
    
    const storedIndex = sessionStorage.getItem('unlockedIndex');
    return storedIndex ? parseInt(storedIndex) : 0;
  });

  const [completedIndexes, setCompletedIndexes] = useState(() => {
    
    const storedIndexes = sessionStorage.getItem('completedIndexes');
    return storedIndexes ? JSON.parse(storedIndexes) : [];
  });


  lessonsAndGamesData.sort((a, b) => new Date(a.createdTime) - new Date(b.createdTime));
  
  const handleItemCompletion = (completedItemIndex) => {
    if (completedItemIndex === unlockedIndex && !completedIndexes.includes(completedItemIndex)) {
      setUnlockedIndex(unlockedIndex + 1);
      setCompletedIndexes([...completedIndexes, completedItemIndex]);
    }
    sessionStorage.setItem('unlockedIndex', unlockedIndex + 1);
    sessionStorage.setItem('completedIndexes', JSON.stringify([...completedIndexes, completedItemIndex]));      //FOR NOW SessionStorage ==> mba3ad ndirou API ENDPOINT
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
// import axiosInstance from '../../utils/axiosInstance';
// import './LessonsAndGames.css'

// const LessonsAndGames = ({ content }) => {
//   const [unlockedIndex, setUnlockedIndex] = useState(() => {
//     const storedIndex = sessionStorage.getItem('unlockedIndex');
//     return storedIndex ? parseInt(storedIndex) : 0;
//   });

//   const [completedIndexes, setCompletedIndexes] = useState(() => {
//     const storedIndexes = sessionStorage.getItem('completedIndexes');
//     return storedIndexes ? JSON.parse(storedIndexes) : [];
//   });

//   content.sort((a, b) => new Date(a.createdTime) - new Date(b.createdTime));

//   const handleItemCompletion = async (completedItemIndex, contentType, contentId) => {
//     try {
//       await axiosInstance.post(`completion/${contentId}/`);
      
//       if (completedItemIndex === unlockedIndex && !completedIndexes.includes(completedItemIndex)) {
//         setUnlockedIndex(unlockedIndex + 1);
//         setCompletedIndexes([...completedIndexes, completedItemIndex]);
//       }
//       sessionStorage.setItem('unlockedIndex', unlockedIndex + 1);
//       sessionStorage.setItem('completedIndexes', JSON.stringify([...completedIndexes, completedItemIndex])); // Vous pouvez remplacer cela par une logique de mise à jour du statut de la leçon dans le composant lui-même
//     } catch (error) {
//       console.error('Erreur lors de la mise à jour de la progression:', error);
//     }
//   };

//   return (
//     <div className="lessons-and-games">
//       <div className='content-section'>
//         <ul>
//           {content.map((item, index) => (
//             <li key={item.addedDate} className={index > unlockedIndex && !completedIndexes.includes(index - 1) ? 'locked-item' : ''}>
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











// import { useState, useEffect } from 'react';
// import Lesson from '../../components/LessonCard/Lesson'
// import { useParams } from 'react-router-dom';
// import Game from '../../components/Game/Game'
// import axiosInstance from '../../utils/axiosInstance';
// import './LessonsAndGames.css'

// const LessonsAndGames = ({content}) => {
//   const [content1, setContent] = useState([]);
//   const [unlockedIndex, setUnlockedIndex] = useState(0);
//   const [completedIndexes, setCompletedIndexes] = useState([]);
//   const { id } = useParams();

//   useEffect(() => {
//     const fetchUnlockedContent = async () => {
//       try {
//         const response = await axiosInstance.get(`content/${id}/`);
//         const unlockedContent = response.data;
//         setContent(unlockedContent);
        
//         // Mettre à jour l'index débloqué
//         if (unlockedContent.length > 0) {
//           setUnlockedIndex(unlockedContent.length );
//         }

//         // Mettre à jour les indexes des contenus complétés
//         const completedIndexes = unlockedContent.map((content, index) => index);
//         setCompletedIndexes(completedIndexes);

//         // Stocker les données dans le sessionStorage
//         sessionStorage.setItem('unlockedIndex', unlockedContent.length - 1);
//         sessionStorage.setItem('completedIndexes', JSON.stringify(completedIndexes));
//       } catch (error) {
//         console.error('Erreur lors de la récupération des contenus débloqués:', error);
//       }
//     };

//     // Appeler la fonction pour récupérer les contenus débloqués
//     fetchUnlockedContent();
//   }, [id]); // La dépendance vide signifie que cette fonction est exécutée une seule fois après le montage du composant

//   const handleItemCompletion = async (completedItemIndex, contentType, contentId) => {
//     try {
//       await axiosInstance.post(`${id}/completion/${contentId}/`, { content_type: contentType }); // Passer le type de contenu choisi

//       // Mettre à jour l'index débloqué
//       if (completedItemIndex === unlockedIndex && !completedIndexes.includes(completedItemIndex)) {
//         setUnlockedIndex(unlockedIndex + 1);
//       }

//       // Mettre à jour les indexes des contenus complétés
//       const updatedCompletedIndexes = [...completedIndexes, completedItemIndex];
//       setCompletedIndexes(updatedCompletedIndexes);

//       // Stocker les données dans le sessionStorage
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
