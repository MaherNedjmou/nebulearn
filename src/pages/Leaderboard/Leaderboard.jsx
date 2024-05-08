import './Leaderboard.css'
import silver_badge from '../../assets/imgs/silver_badge.png'
import gold_badge from '../../assets/imgs/gold_badge.png'
import bronze_badge from '../../assets/imgs/bronze_badge.png'
import ParticlesFlyingStars from '../../components/ParticlesFlyingStars/ParticlesFlyingStars'

const Leaderboard = () => {
    return (
        <div className='leaderboard'>
            <ParticlesFlyingStars/>
            <div className='top-3'>
                <div className='two'>
                    <img className='rank-icon' src={silver_badge} alt="" />
                    <img className='profile-pic' src="https://cdn-icons-png.flaticon.com/512/149/149071.png" alt="" />
                    <span>
                        <h2>Username</h2>
                        <h3>title</h3>
                    </span>
                    <div>
                        <h3>Score</h3>
                        <h3>Rank</h3>
                    </div>
                </div>
                <div className='one'>
                    <img className='rank-icon' src={gold_badge} alt="" />
                    <img className='profile-pic' src="https://cdn-icons-png.flaticon.com/512/149/149071.png" alt="" />
                    <span>
                        <h2>Username</h2>
                        <h3>title</h3>
                    </span>
                    <div>
                        <h3>Score</h3>
                        <h3>Rank</h3>
                    </div>
                </div>
                <div className='three'>
                    <img className='rank-icon' src={bronze_badge} alt="" />
                    <img className='profile-pic' src="https://cdn-icons-png.flaticon.com/512/149/149071.png" alt="" />
                    <span>
                        <h2>Username</h2>
                        <h3>title</h3>
                    </span>
                    <div>
                        <h3>Score</h3>
                        <h3>Rank</h3>
                    </div>
                </div>
            </div>
            <div className='top-rest'>
                <ScoreRank />
                <ScoreRank />
                <ScoreRank />
                <ScoreRank />
                <ScoreRank />
                <ScoreRank />
            </div>
        </div>
    )
}

export default Leaderboard

function ScoreRank(){
    return (
        <div className='score-rank'>
            <div className='sort'>
                <h4>4</h4>
            </div>
            <div className='profile'>
                <img src="https://cdn-icons-png.flaticon.com/512/149/149071.png" />
                <div className='profile-info'>
                    <h4>Username</h4>
                    <h4>title</h4>
                </div>
            </div>
            <div className='rank'>
                <h4>Rank</h4>
                <h3>1</h3>
            </div>
            <div className='score'>
                <h4>Score</h4>
                <h3 className='colored-span'>100</h3>
            </div>
        </div>
    )
}