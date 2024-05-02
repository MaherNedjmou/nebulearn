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
        width: '80%',
        height: '80%',
        boxShadow: '0 4px 8px 0 rgba(0, 0, 0, 0.2), 0 6px 20px 0 rgba(0, 0, 0, 0.19)',
        background: 'var(--cyber-light-gray)'
    },
};

const Game = ({ type, createdTime, title, estimatedTime, onClickGame }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleClick = () => {
        setIsModalOpen(!isModalOpen);
        onClickGame && onClickGame(); 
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
                <p style={{marginRight: '1rem'}}>{estimatedTime}</p>
            </div>
            <Modal
                isOpen={isModalOpen}
                onRequestClose={() => setIsModalOpen(false)}
                style={customStyles}
                contentLabel="Game Content"
            >
                <GameContent content={<GameContent />} onClose={() => setIsModalOpen(false)} /> 
            </Modal>
        </div>
    )
}

export default Game