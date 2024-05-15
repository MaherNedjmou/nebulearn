import { useState , useEffect} from 'react'
import './LessonContent.css'
import { Document, Page } from 'react-pdf';
import pdf from '../../assets/RE4.pdf'

const LessonContent = ({ content, title, onClose, onComplete }) => {
  const [numPages, setNumPages] = useState();

  function onDocumentLoadSuccess({ numPages }) {
    setNumPages(numPages);
  }

  return (
    <div className='lesson-content'>
      <h1>{title}</h1>
      <Document file={pdf} onLoadSuccess={onDocumentLoadSuccess}>
      {/* <Document file={content} onLoadSuccess={onDocumentLoadSuccess}>  */}
        {Array.apply(null, Array(numPages))
          .map((x, i) => i + 1)
          .map((page, i) => (
            <Page 
            key={i}
            pageNumber={page} 
            renderAnnotationLayer={false}
            renderTextLayer={false}
            width={900}
            />
          ))
        }
      </Document>
      <button onClick={()=>{onClose(); onComplete()}}>Unlock next</button>
    </div>
  )
}

export default LessonContent