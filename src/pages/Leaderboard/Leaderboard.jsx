// import './Leaderboard.css'
// import silver_badge from '../../assets/imgs/silver_badge.png'
// import gold_badge from '../../assets/imgs/gold_badge.png'
// import bronze_badge from '../../assets/imgs/bronze_badge.png'
// import ParticlesFlyingStars from '../../components/ParticlesFlyingStars/ParticlesFlyingStars'

// const Leaderboard = () => {
//     return (
//         <div className='leaderboard'>
//             <ParticlesFlyingStars/>
//             <div className='top-3'>
//                 <div className='two'>
//                     <img className='rank-icon' src={silver_badge} alt="" />
//                     <img className='profile-pic' src="https://cdn-icons-png.flaticon.com/512/149/149071.png" alt="" />
//                     <span>
//                         <h2>Username</h2>
//                         <h3>title</h3>
//                     </span>
//                     <div>
//                         <h3>Score</h3>
//                         <h3>Rank</h3>
//                     </div>
//                 </div>
//                 <div className='one'>
//                     <img className='rank-icon' src={gold_badge} alt="" />
//                     <img className='profile-pic' src="https://cdn-icons-png.flaticon.com/512/149/149071.png" alt="" />
//                     <span>
//                         <h2>Username</h2>
//                         <h3>title</h3>
//                     </span>
//                     <div>
//                         <h3>Score</h3>
//                         <h3>Rank</h3>
//                     </div>
//                 </div>
//                 <div className='three'>
//                     <img className='rank-icon' src={bronze_badge} alt="" />
//                     <img className='profile-pic' src="https://cdn-icons-png.flaticon.com/512/149/149071.png" alt="" />
//                     <span>
//                         <h2>Username</h2>
//                         <h3>title</h3>
//                     </span>
//                     <div>
//                         <h3>Score</h3>
//                         <h3>Rank</h3>
//                     </div>
//                 </div>
//             </div>
//             <div className='top-rest'>
//                 <ScoreRank />
//                 <ScoreRank />
//                 <ScoreRank />
//                 <ScoreRank />
//                 <ScoreRank />
//                 <ScoreRank />
//             </div>
//         </div>
//     )
// }

// export default Leaderboard

// function ScoreRank(){
//     return (
//         <div className='score-rank'>
//             <div className='sort'>
//                 <h4>4</h4>
//             </div>
//             <div className='profile'>
//                 <img src="https://cdn-icons-png.flaticon.com/512/149/149071.png" />
//                 <div className='profile-info'>
//                     <h4>Username</h4>
//                     <h4>title</h4>
//                 </div>
//             </div>
//             <div className='rank'>
//                 <h4>Rank</h4>
//                 <h3>1</h3>
//             </div>
//             <div className='score'>
//                 <h4>Score</h4>
//                 <h3 className='colored-span'>100</h3>
//             </div>
//         </div>
//     )
// }











import React, { useState, useEffect } from 'react';
import axiosInstance from '../../utils/axiosInstance';
import './Leaderboard.css';
import silver_badge from '../../assets/imgs/silver_badge.png';
import gold_badge from '../../assets/imgs/gold_badge.png';
import bronze_badge from '../../assets/imgs/bronze_badge.png';
import ParticlesFlyingStars from '../../components/ParticlesFlyingStars/ParticlesFlyingStars';

const Leaderboard = () => {
    const [topThree, setTopThree] = useState([]);
    const [restOfRanking, setRestOfRanking] = useState([]);

    useEffect(() => {
        axiosInstance.get('student-scores-ranking/')
            .then(response => {
                const data = response.data.ranking;
                setTopThree(data.slice(0, 3));
                setRestOfRanking(data.slice(3));
                console.log(response.data.ranking)
                console.log(response.data.student_position)
            })
    }, []);

    return (
        <div className='leaderboard'>
            <ParticlesFlyingStars/>
            <div className='top-3'>
                {topThree.map((item, index) => (
                    <div key={index} className={index === 0 ? 'one' : index === 1 ? 'two' : 'three'}>
                        <img className='rank-icon' src={index === 0 ? gold_badge : index === 1 ? silver_badge : bronze_badge} alt="" />
                        <img className='profile-pic' src={item.profile_image? item.profile_image : "https://cdn-icons-png.flaticon.com/512/149/149071.png"} alt="" />
                        <span>
                            <h2>{item.username}</h2>
                            <h3>{item.title}</h3>
                        </span>
                        <div>
                            <h3>Score {item.total_score}</h3>
                            <h3>Rank {item.rank}</h3>
                        </div>
                    </div>
                ))}
            </div>
            <div className='top-rest'>
                {restOfRanking.map((item, index) => (
                    <ScoreRank key={index} data={item} rank={index + 4} />
                ))}
            </div>
        </div>
    );
};

const ScoreRank = ({ data, rank }) => {
    return (
        <div className='score-rank'>
            <div className='sort'>
                <h4>{rank}</h4>
            </div>
            <div className='profile'>
                <img src={data.profile_image? data.profile_image : "https://cdn-icons-png.flaticon.com/512/149/149071.png"} alt="" />
                <div className='profile-info'>
                    <h4>{data.username}</h4>
                    <h4>{data.title}</h4>
                </div>
            </div>
            <div className='rank'>
                <h4>Rank</h4>
                <h3>{data.rank}</h3>
            </div>
            <div className='score'>
                <h4>Score</h4>
                <h3 className='colored-span'>{data.total_score}</h3>
            </div>
        </div>
    );
};

export default Leaderboard;