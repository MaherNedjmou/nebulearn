import './Lesson.css'
import { MdOutlinePlayLesson } from "react-icons/md";

const Lesson = () => {


    return (
        <div className='lesson'>

            <div className='lesson-header'>
                <div className="play-icon">
                    <MdOutlinePlayLesson />
                </div>
                <p>lesson title</p>
            </div>

            {/* <div className='lesson-content'>
                <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Explicabo recusandae rerum dolorum, ipsa cumque ipsum minima, animi natus nihil laudantium amet obcaecati, labore atque mollitia eligendi nobis reiciendis! Quisquam, reiciendis.</p>
            </div> */}

        </div>
    )

}

export default Lesson


// import { MdOutlinePlayLesson } from "react-icons/md";
// import './Lesson.css'
// const Lesson = ({title, content}) => {

//     return (
//         <div className='lesson'>
//             <div className='lesson-header'>
//                 <div className="play-icon">
//                     <MdOutlinePlayLesson />
//                 </div>
//                 <p>{title}</p>
//             </div>

//             <div className='lesson-content'>
//                 <p>{content}</p>
//             </div>
//         </div>
//     )
// }

// export default Lesson