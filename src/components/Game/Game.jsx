import { useState } from 'react'
import { CgController } from "react-icons/cg";
import './Game.css'
import GameContent from '../GameContent/GameContent'
import Modal from 'react-modal';

Modal.setAppElement('#root'); 
const customStyles = {
    content: {
        top: '50%',
        left: '50%',
        right: 'auto',
        bottom: 'auto',
        marginRight: '-50%',
        transform: 'translate(-50%, -50%)',
        border: 'none',
        width: '90%',
        height: '90%',
        boxShadow: '0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19)',
        background: 'var(--cyber-light-gray)'
    },
};

const Game = ({id, game_path, score, title, onClickGame, onComplete, index }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isCompleted, setIsCompleted] = useState(false);

    const handleClick = () => {
        setIsModalOpen(!isModalOpen);
        onClickGame && onClickGame(); 
    };

    const handleGameCompletion = () => {
        if (!isCompleted) {
            onComplete(index);
            setIsCompleted(true);
        }
    };
    
    return (
        <div className='game'>
            <div className='game-header'>
                <div className="game-left">
                    <div className="play-icon" onClick={handleClick}>
                        <CgController />
                    </div>
                    <p>Game : {title}</p>
                </div>
                <p style={{marginRight: '1rem'}}>score: {sessionStorage.getItem(score)}</p>
            </div>
            <Modal
                isOpen={isModalOpen}
                onRequestClose={() => setIsModalOpen(false)}
                style={customStyles}
                contentLabel="Game Content"
            >
                <GameContent id={id} score={score? score : 0} content={game_path} onClose={() => setIsModalOpen(false)} onComplete={handleGameCompletion} /> 
            </Modal>
        </div>
    )
}

export default Game