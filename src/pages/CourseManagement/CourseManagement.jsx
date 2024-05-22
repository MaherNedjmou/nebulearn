// import React, { useState, useRef } from 'react'
// import './CourseManagement.css'
// import { Table, Button, Modal, Input, Space, Tag } from 'antd'
// import Highlighter from 'react-highlight-words';
// import { MdDeleteOutline } from "react-icons/md";
// import { FaRegEdit } from "react-icons/fa";
// import { FaSearch } from "react-icons/fa";
// import { FaPlus } from 'react-icons/fa';
// import { HiMagnifyingGlassPlus } from "react-icons/hi2";
// import AddCourseForm from '../../components/AddCourseForm/AddCourseForm';
// import EditCourseForm from '../../components/EditCourseForm/EditCourseForm';

// const CourseManagement = () => {
//   const [dataSource, setDataSource] = useState([
//     {
//       key: 1,
//       id: 1,
//       title: 'Introduction to Java',
//       topic: 'Programming Language',
//       difficulty: 'beginner',
//       description: 'description 1: this is the description of course 1 doing it for the tests ',
//     },
//     {
//       key: 2,
//       id: 2,
//       title: 'course 2',
//       topic: 'topic 2',
//       difficulty: 'intermediate',
//       description: 'description 2',
//     },
//     {
//       key: 3,
//       id: 3,
//       title: 'course 3',
//       topic: 'topic 3',
//       difficulty: 'advanced',
//       description: 'description 3',
//     },
//   ])

//   const [searchText, setSearchText] = useState('');
//   const [searchedColumn, setSearchedColumn] = useState('');
//   const searchInput = useRef(null);

//   const [isModalVisible, setIsModalVisible] = useState(false);            
//   const [isEditModalVisible, setIsEditModalVisible] = useState(false);     
//   const [isEditModalOpen, setIsEditModalOpen] = useState(false);            

//   const handleSearch = (selectedKeys, confirm, dataIndex) => {
//     confirm();
//     setSearchText(selectedKeys[0]);
//     setSearchedColumn(dataIndex);
//   };

//   const handleReset = (clearFilters) => {
//     clearFilters();
//     setSearchText('');
//   };
  
  

//   const getColumnSearchProps = (dataIndex) => ({
//     filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters, close }) => (
//       <div
//         style={{
//           padding: 8,
//         }}
//         onKeyDown={(e) => e.stopPropagation()}
//       >
//         <Input
//           ref={searchInput}
//           placeholder={`Search ${dataIndex}`}
//           value={selectedKeys[0]}
//           onChange={(e) => setSelectedKeys(e.target.value ? [e.target.value] : [])}
//           onPressEnter={() => handleSearch(selectedKeys, confirm, dataIndex)}
//           style={{
//             border: '1px solid var(--cyber-purple)',
//             marginBottom: 8,
//             display: 'block',
//           }}
//         />
//         <Space>
//           <Button
//             type="primary"
//             onClick={() => handleSearch(selectedKeys, confirm, dataIndex)}
//             icon={<FaSearch/>}
//             size="small"
//             style={{
//               backgroundColor: 'var(--cyber-purple)',
//               width: 90,
//             }}
//           >
//             Search
//           </Button>
//           <Button
//             onClick={() => clearFilters && handleReset(clearFilters)}
//             size="small"
//             style={{
//               width: 90,
//             }}
//           >
//             Reset
//           </Button>
//           <Button
//             type="link"
//             size="small"
//             onClick={() => {
//               confirm({
//                 closeDropdown: false,
//               });
//               setSearchText(selectedKeys[0]);
//               setSearchedColumn(dataIndex);
//             }}
//           >
//             Filter
//           </Button>
//           <Button
//             type="link"
//             size="small"
//             onClick={() => {
//               close();
//             }}
//           >
//             close
//           </Button>
//         </Space>
//       </div>
//     ),
//     filterIcon: (filtered) => (
//       <FaSearch 
//         style={{
//           color: filtered ? 'var(--white)' : undefined,
//         }}
//       />
//     ),
//     onFilter: (value, record) =>
//       record[dataIndex].toString().toLowerCase().includes(value.toLowerCase()),
//     onFilterDropdownOpenChange: (visible) => {
//       if (visible) {
//         setTimeout(() => searchInput.current?.select(), 100);
//       }
//     },
//     render: (text) =>
//       searchedColumn === dataIndex ? (
//         <Highlighter
//           highlightStyle={{
//             backgroundColor: '#ffc069',
//             padding: 0,
//           }}
//           searchWords={[searchText]}
//           autoEscape
//           textToHighlight={text ? text.toString() : ''}
//         />
//       ) : (
//         text
//       ),
//   });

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
//       sorter: (a, b) => a.title.localeCompare(b.title),
//       ...getColumnSearchProps('title'),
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
//       filters: [
//         {
//           text: 'Begginner',
//           value: 'begginner',
//         },
//         {
//           text: 'Intermediate',
//           value: 'intermediate',
//         },
//         {
//           text: 'Advanced',
//           value: 'advanced',
//         }
//       ],
//       onFilter: (value, record) => record.difficulty === value,
//       render: (text) => <Tag color={text === 'beginner' ? 'green' : text === 'intermediate' ? 'yellow' : 'red'}>{text}</Tag>,
//     },
//     {
//       key: '5',
//       title: 'Description',
//       dataIndex: 'description',
//       render: (text) => <p style={{width: '300px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{text}</p>,
//     },
//     {
//       key: '6',
//       title: 'Action',
//       render: (record) => {
//         return (
//           <>
//             <HiMagnifyingGlassPlus  onClick={() => handleView(record.id)} className='view-icon' style={{color: 'green',marginRight: '1rem', fontSize: '1.2rem'}}/>
//             <FaRegEdit onClick={() => handleEdit(record.id)} className='edit-icon' style={{color: 'blue', fontSize: '1.2rem'}}/>
//             <MdDeleteOutline onClick={() => handleDelete(record)} className='delete-icon' style={{color: 'red', marginLeft: '1rem', fontSize: '1.2rem'}}/>
//           </>
//         )
//       }
//     }
//   ]

//   const handleAdd = () => {
//     setIsModalVisible(true);
//   }

//   const handleCancel = () => {
//     setIsModalVisible(false);
//   }

//   const handleDelete = (record) => {
//     Modal.confirm({
//       title: 'Are you sure you want to delete this course?',
//       okText: 'Yes',
//       okType: 'danger',
//       onOk: () => {
//         setDataSource(dataSource.filter((item) => item.id !== record.id))
//       }
//     })
//   }

//   const [selectedCourse, setSelectedCourse] = useState(null);
  
//   const getCourseData = (courseId) => {
//     return dataSource.find((course) => course.id === courseId);
//   };

//   const handleEdit = (courseId) => {          //edit course button => table line 209
//     const course = getCourseData(courseId);
//     setSelectedCourse(course);
//     setIsEditModalVisible(true);
//   }

//   const handleCancelEdit = () => {
//     setIsEditModalVisible(false);
//     setIsEditModalOpen(false);
//   }


//   return (
//     <div className='course-management'>
//       <button className='add-course-button' onClick={handleAdd}>
//         <FaPlus className='add-icon'/>
//         Add Course</button>
//       <div className='course-management-body'>
//         <Table 
//           columns={columns}
//           dataSource={dataSource}
//           style={{width: 'auto'}}>
//         </Table>
//       </div>
//       <Modal
//         title="Add Course"
//         open={isModalVisible}
//         onCancel={handleCancel}
//         footer={null}
//         style={{top: 20}}
//         >
//         <AddCourseForm />
//       </Modal>
//       {isEditModalVisible && 
//             <Modal
//             title="Edit Course"
//             open={isEditModalVisible}
//             onCancel={handleCancelEdit}
//             footer={null}
//             style={{top: 20}}
//           >
//             {selectedCourse && <EditCourseForm course={selectedCourse} />}
//           </Modal>}

//     </div>
//   )
// }

// export default CourseManagement







import React, { useState, useEffect, useRef } from 'react'
import './CourseManagement.css'
import { Table, Button, Modal, Input, Space, Tag } from 'antd'
import Highlighter from 'react-highlight-words';
import { MdDeleteOutline } from "react-icons/md";
import { FaRegEdit } from "react-icons/fa";
import { FaSearch } from "react-icons/fa";
import { FaPlus } from 'react-icons/fa';
import { HiMagnifyingGlassPlus } from "react-icons/hi2";
import axios from 'axios';
import AddCourseForm from '../../components/AddCourseForm/AddCourseForm';
import EditCourseForm from '../../components/EditCourseForm/EditCourseForm';

const CourseManagement = () => {
  const [courses, setCourses] = useState([]);
  const token = localStorage.getItem('access') ? JSON.parse(localStorage.getItem('access')) : ''

  useEffect(() => {
      Load();
  }, []);

  async function Load() {
      const result = await axios.get("http://127.0.0.1:8000/courses/get_all_courses");
      setCourses(result.data);
  }

  const [searchText, setSearchText] = useState('');
  const [searchedColumn, setSearchedColumn] = useState('');
  const searchInput = useRef(null);

  const [isModalVisible, setIsModalVisible] = useState(false);            
  const [isEditModalVisible, setIsEditModalVisible] = useState(false);     
  const [isEditModalOpen, setIsEditModalOpen] = useState(false); 

  const handleSearch = (selectedKeys, confirm, dataIndex) => {
    confirm();
    setSearchText(selectedKeys[0]);
    setSearchedColumn(dataIndex);
  };

  const handleReset = (clearFilters) => {
    clearFilters();
    setSearchText('');
  };
  
  const getColumnSearchProps = (dataIndex) => ({
    filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters, close }) => (
      <div
        style={{
          padding: 8,
        }}
        onKeyDown={(e) => e.stopPropagation()}
      >
        <Input
          ref={searchInput}
          placeholder={`Search ${dataIndex}`}
          value={selectedKeys[0]}
          onChange={(e) => setSelectedKeys(e.target.value ? [e.target.value] : [])}
          onPressEnter={() => handleSearch(selectedKeys, confirm, dataIndex)}
          style={{
            border: '1px solid var(--cyber-purple)',
            marginBottom: 8,
            display: 'block',
          }}
        />
        <Space>
          <Button
            type="primary"
            onClick={() => handleSearch(selectedKeys, confirm, dataIndex)}
            icon={<FaSearch/>}
            size="small"
            style={{
              backgroundColor: 'var(--cyber-purple)',
              width: 90,
            }}
          >
            Search
          </Button>
          <Button
            onClick={() => clearFilters && handleReset(clearFilters)}
            size="small"
            style={{
              width: 90,
            }}
          >
            Reset
          </Button>
          <Button
            type="link"
            size="small"
            onClick={() => {
              confirm({
                closeDropdown: false,
              });
              setSearchText(selectedKeys[0]);
              setSearchedColumn(dataIndex);
            }}
          >
            Filter
          </Button>
          <Button
            type="link"
            size="small"
            onClick={() => {
              close();
            }}
          >
            close
          </Button>
        </Space>
      </div>
    ),
    filterIcon: (filtered) => (
      <FaSearch 
        style={{
          color: filtered ? 'var(--white)' : undefined,
        }}
      />
    ),
    onFilter: (value, record) =>
      record[dataIndex].toString().toLowerCase().includes(value.toLowerCase()),
    onFilterDropdownOpenChange: (visible) => {
      if (visible) {
        setTimeout(() => searchInput.current?.select(), 100);
      }
    },
    render: (text) =>
      searchedColumn === dataIndex ? (
        <Highlighter
          highlightStyle={{
            backgroundColor: '#ffc069',
            padding: 0,
          }}
          searchWords={[searchText]}
          autoEscape
          textToHighlight={text ? text.toString() : ''}
        />
      ) : (
        text
      ),
  });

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
      sorter: (a, b) => a.title.localeCompare(b.title),
      ...getColumnSearchProps('title'),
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
      filters: [
        {
          text: 'Beginner',
          value: 'beginner',
        },
        {
          text: 'Intermediate',
          value: 'intermediate',
        },
        {
          text: 'Advanced',
          value: 'advanced',
        }
      ],
      onFilter: (value, record) => record.difficulty === value,
      render: (text) => <Tag color={text === 'beginner' ? 'green' : text === 'intermediate' ? 'yellow' : 'red'}>{text}</Tag>,
    },
    {
      key: '5',
      title: 'Description',
      dataIndex: 'description',
      render: (text) => <p style={{width: '300px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{text}</p>,
    },
    {
      key: '6',
      title: 'Action',
      render: (record) => {
        return (
          <>
            <HiMagnifyingGlassPlus  onClick={() => handleView(record.id)} className='view-icon' style={{color: 'green',marginRight: '1rem', fontSize: '1.2rem'}}/>
            <FaRegEdit onClick={() => handleEdit(record.id)} className='edit-icon' style={{color: 'blue', fontSize: '1.2rem'}}/>
            <MdDeleteOutline onClick={() => handleDelete(record)} className='delete-icon' style={{color: 'red', marginLeft: '1rem', fontSize: '1.2rem'}}/>
          </>
        )
      }
    }
  ]

  const handleAdd = () => {
    setIsModalVisible(true);
  }

  const handleCancel = () => {
    setIsModalVisible(false);
  }

  const handleDelete = (record) => {
    Modal.confirm({
      title: 'Are you sure you want to delete this course?',
      okText: 'Yes',
      okType: 'danger',
      onOk: async () => {
        await axios.delete(`http://127.0.0.1:8000/courses/delete/${record.id}`,{
          'Content-type':'application/json',
          headers:{ 'Authorization': localStorage.getItem('access') ? `Bearer ${token}`: null}});
        setCourses(courses.filter((item) => item.id !== record.id));
      }
    })
  }

  const [selectedCourse, setSelectedCourse] = useState(null);
  
  const getCourseData = (courseId) => {
    return courses.find((course) => course.id === courseId);
  };

  const handleEdit = (courseId) => {
    const course = getCourseData(courseId);
    setSelectedCourse(course);
    setIsEditModalVisible(true);
  }

  const handleCancelEdit = () => {
    setIsEditModalVisible(false);
    setIsEditModalOpen(false);
  }

  return (
    <div className='course-management'>
      <button className='add-course-button' onClick={handleAdd}>
        <FaPlus className='add-icon'/>
        Add Course</button>
      <div className='course-management-body'>
        <Table 
          columns={columns}
          dataSource={courses}
          style={{width: 'auto'}}>
        </Table>
      </div>
      <Modal
        title="Add Course"
        open={isModalVisible}
        onCancel={handleCancel}
        footer={null}
        style={{top: 20}}
        >
        <AddCourseForm />
      </Modal>
      {isEditModalVisible && 
            <Modal
            title="Edit Course"
            open={isEditModalVisible}
            onCancel={handleCancelEdit}
            footer={null}
            style={{top: 20}}
          >
            {selectedCourse && <EditCourseForm course={selectedCourse} />}
          </Modal>}

    </div>
  )
}

export default CourseManagement