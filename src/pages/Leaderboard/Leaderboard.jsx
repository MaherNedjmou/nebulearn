import './Leaderboard.css'

const Leaderboard = () => {
    return (
        <div className='leaderboard'>
            {/* <div className='top-3'>
                <div className='two'>
                    <img src="https://cdn-icons-png.flaticon.com/512/149/149071.png" alt="" />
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
                    <img src="https://cdn-icons-png.flaticon.com/512/149/149071.png" alt="" />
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
                    <img src="https://cdn-icons-png.flaticon.com/512/149/149071.png" alt="" />
                    <span>
                        <h2>Username</h2>
                        <h3>title</h3>
                    </span>
                    <div>
                        <h3>Score</h3>
                        <h3>Rank</h3>
                    </div>
                </div>
            </div> */}
            <div className='top-rest'>
                <ScoreRank />
            </div>
        </div>
    )
}

export default Leaderboard

function ScoreRank(){
    return (
        <div className='score-rank'>
            <h3 className='sort'>5</h3>
            <div className='profile'>
                <img src="https://cdn-icons-png.flaticon.com/512/149/149071.png" />
                <div className='profile-info'>
                    <h4>Username</h4>
                    <h4>title</h4>
                </div>
            </div>
            <div className='score'>
                <h4>Score</h4>
                <h3 className='colored-span'>100</h3>
            </div>
            <div className='rank'>
                <h4>Rank</h4>
                <h3>1</h3>
            </div>
        </div>
    )
}