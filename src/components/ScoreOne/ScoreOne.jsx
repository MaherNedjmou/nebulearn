import './ScoreOne.css'

const ScoreOne = () => {
    return (
        <div className='score-course'>
            <div className='profile'>
                <img src="https://cdn-icons-png.flaticon.com/512/149/149071.png" />
                <div className='profile-info'>
                    <h4>Firstname Lastname</h4>
                    <h4>Username</h4>
                </div>
            </div>
            <div className='score'>
                <h4>Score</h4>
                <h3 className='colored-span'>100</h3>
            </div>
        </div>
    )
}

export default ScoreOne







// import './ScoreOne.css'

// const ScoreOne = ({ student_firstname, student_lastname, score, cover }) => {
//     return (
//         <div className='score-course'>
//             <div className='profile'>
//                 <img src={cover? cover : "https://cdn-icons-png.flaticon.com/512/149/149071.png"} alt="Profile" />
//                 <div className='profile-info'>
//                     <h4>{student_firstname}</h4>
//                     <div className='score'>
//                         <h4>Score</h4>
//                         <h3 className='colored-span'>{score}</h3>
//                     </div>
//                 </div>
//             </div>
            
//         </div>
//     )
// }

// export default ScoreOne
