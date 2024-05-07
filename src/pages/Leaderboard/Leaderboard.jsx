import './Leaderboard.css'

const Leaderboard = () => {
    return (
        <div className='leaderboard'>
            <div className='top-3'>
                <div className='two'>
                    <img src="https://cdn-icons-png.flaticon.com/512/149/149071.png" alt="" />
                    <h2>Username</h2>
                    <div>
                        <h3>Score</h3>
                        <h3>Rank</h3>
                    </div>
                </div>
                <div className='one'>
                    <img src="https://cdn-icons-png.flaticon.com/512/149/149071.png" alt="" />
                    <h2>Username</h2>
                    <div>
                        <h3>Score</h3>
                        <h3>Rank</h3>
                    </div>
                </div>
                <div className='three'>
                    <img src="https://cdn-icons-png.flaticon.com/512/149/149071.png" alt="" />
                    <h2>Username</h2>
                    <div>
                        <h3>Score</h3>
                        <h3>Rank</h3>
                    </div>
                </div>
            </div>
            <div className='top-rest'>

            </div>
        </div>
    )
}

export default Leaderboard
