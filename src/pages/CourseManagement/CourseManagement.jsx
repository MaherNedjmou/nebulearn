import React, { useState } from 'react'
import './CourseManagement.css'
import { Table, Button, Modal } from 'antd'
import { MdDeleteOutline } from "react-icons/md";
import { FaRegEdit } from "react-icons/fa";

const CourseManagement = () => {
  const [dataSource, setDataSource] = useState([
    {
      key: 1,
      id: 1,
      title: 'course 1',
      topic: 'topic 1',
      difficulty: 'easy',
      description: 'description 1',
    },
    {
      key: 2,
      id: 2,
      title: 'course 2',
      topic: 'topic 2',
      difficulty: 'medium',
      description: 'description 2',
    },
    {
      key: 3,
      id: 3,
      title: 'course 3',
      topic: 'topic 3',
      difficulty: 'hard',
      description: 'description 3',
    }
  ])

  const columns = [
    {
      key: '1',
      title: 'ID',
      dataIndex: 'id',
    },
    {
      key: '2',
      title: 'Title',
      dataIndex: 'title',
    },
    {
      key: '3',
      title: 'Topic',
      dataIndex: 'topic',
    },
    {
      key: '4',
      title: 'Difficulty',
      dataIndex: 'difficulty',
    },
    {
      key: '5',
      title: 'Description',
      dataIndex: 'description',
    },
    {
      key: '6',
      title: 'Action',
      render: (record) => {
        return (
          <>
            <FaRegEdit onClick={() => handleEdit(record)} className='edit-icon'/>
            <MdDeleteOutline onClick={() => handleDelete(record)} className='delete-icon' style={{color: 'red', marginLeft: '1rem'}}/>
          </>
        )
      }
    }
  ]

  const handleDelete = (record) => {
    Modal.confirm({
      title: 'Are you sure you want to delete this course?',
      okText: 'Yes',
      okType: 'danger',
      onOk: () => {
        setDataSource(dataSource.filter((item) => item.id !== record.id))
      }
    })
  }

  const handleEdit = () => {
    
  }

  return (
    <div className='course-management'>

      <Button>Add Course</Button>
      <div className='course-management-body'>
        <Table 
          columns={columns}
          dataSource={dataSource}>
        </Table>
      </div>    
    </div>
  )
}

export default CourseManagement


// import React, { useState, useEffect } from 'react'
// import './CourseManagement.css'
// import { Table, Button, Modal } from 'antd'
// import { MdDeleteOutline } from "react-icons/md";
// import { FaRegEdit } from "react-icons/fa";
// import axios from 'axios';

// const CourseManagement = () => {
//   const [courses, setCourses] = useState([]);

//   useEffect(() => {
//       Load();
//   }, []);
  
//   async function Load() {
//       const result = await axios.get("http://127.0.0.1:8000/courses/get_all_courses");
//       setCourses(result.data);
//   }

//   const columns = [
//     {
//       key: '1',
//       title: 'ID',
//       dataIndex: 'id',
//     },
//     {
//       key: '2',
//       title: 'Title',
//       dataIndex: 'title',
//     },
//     {
//       key: '3',
//       title: 'Topic',
//       dataIndex: 'topic',
//     },
//     {
//       key: '4',
//       title: 'Difficulty',
//       dataIndex: 'difficulty',
//     },
//     {
//       key: '5',
//       title: 'Description',
//       dataIndex: 'description',
//     },
//     {
//       key: '6',
//       title: 'Action',
//       render: (record) => {
//         return (
//           <>
//             <FaRegEdit onClick={() => handleEdit(record)} className='edit-icon'/>
//             <MdDeleteOutline onClick={() => handleDelete(record)} className='delete-icon' style={{color: 'red', marginLeft: '1rem'}}/>
//           </>
//         )
//       }
//     }
//   ]

//   const handleDelete = (record) => {
//     Modal.confirm({
//       title: 'Are you sure you want to delete this course?',
//       okText: 'Yes',
//       okType: 'danger',
//       onOk: async () => {
//         await axios.delete(`http://127.0.0.1:8000/courses/delete/${record.id}`);
//         setCourses(courses.filter((item) => item.id !== record.id));
//       }
//     })
//   }

//   const handleEdit = async () => {
    
//   }

//   return (
//     <div className='course-management'>

//       <Button>Add Course</Button>
//       <div className='course-management-body'>
//         <Table 
//           columns={columns}
//           dataSource={courses}>
//         </Table>
//       </div>    
//     </div>
//   )
// }

// export default CourseManagement