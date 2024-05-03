import { useState , useEffect} from 'react'
import './LessonContent.css'
import { Document, Page } from 'react-pdf';
import pdf from '../../assets/1.pdf'

const LessonContent = ({ content, onClose, onComplete }) => {

  const [numPages, setNumPages] = useState();
  const [pageNumber, setPageNumber] = useState(1);

  function onDocumentLoadSuccess({ numPages }) {
    setNumPages(numPages);
  }

  return (
    <div className='lesson-content'>
      <Document file={pdf} onLoadSuccess={onDocumentLoadSuccess}>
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
      <button onClick={()=>{onClose(); onComplete()}}>Done</button>
    </div>
  )
}

export default LessonContent