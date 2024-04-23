import React from 'react'
import Lesson from '../../components/LessonCard/Lesson'
import Game from '../../components/Game/Game'
import './LessonsAndGames.css'

const LessonsAndGames = ({content}) => {
  console.log('received content:', content);
  const lessons = content.filter(item => item.type === 'lesson');
  const games = content.filter(game => game.type === 'game');

  return (
    <div className="lessons-and-games">
      <h2>Lessons</h2>
      {lessons.map(lesson => (
        <Lesson key={lesson.id} lessonData={lesson} />
      ))}

      <h2>Games</h2>
      {games.map(game => (
        <Game key={game.id} gameData={game} />
      ))}
    </div>
  )
}

export default LessonsAndGames