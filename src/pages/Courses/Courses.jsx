import { useEffect, useState } from 'react'
import './Courses.css'
import CourseCard from '../../components/CourseCard/CourseCard'
import axios from 'axios';
import ParticlesComponent from '../../components/ParticlesBg/ParticlesBg'

const Courses = () => {
  const [courses, setCourses] = useState([]);

    
    
    async function Load() {
        const result = await axios.get("http://127.0.0.1:8000/courses/get_all_courses");
        setCourses(result.data);
        console.log(courses)
    }

    const [searchTerm, setSearchTerm] = useState('');
    const [selectedDifficulty, setSelectedDifficulty] = useState('all');
    const [selectedTopic, setSelectedTopic] = useState('all');
    const [filteredCourses, setFilteredCourses] = useState(courses);
  
    const handleSearchChange = (event) => {
      setSearchTerm(event.target.value.toLowerCase()); // Ensure case-insensitive search
    };
  
    const handleDifficultyChange = (event) => {
      setSelectedDifficulty(event.target.value);
    };
  
    const handleTopicChange = (event) => {
      setSelectedTopic(event.target.value);
    };
  
    const applyFilters = () => {
      let filteredData = courses;
  
      // Filter by search term
      if (searchTerm) {
        filteredData = filteredData.filter((course) =>
          course.title.toLowerCase().includes(searchTerm)
        );
      }
  
      // Filter by difficulty (if not "all")
      if (selectedDifficulty !== 'all') {
        filteredData = filteredData.filter(
          (course) => course.difficulty === selectedDifficulty
        );
      }
  
      // Filter by topic (if not "all")
      if (selectedTopic !== 'all') {
        filteredData = filteredData.filter((course) => course.topic === selectedTopic);
      }
  
      setFilteredCourses(filteredData);
    };
  
    // Call applyFilters whenever filters change
    useEffect(() => {
      Load();
      applyFilters();
    }, [searchTerm, selectedDifficulty, selectedTopic]);
    
    return (
        <div className='courses'>
            <h1>Courses</h1>
            <div className='search-filter-container'>
                <div className='input-box'>
                    <input
                        type="text"
                        placeholder="Search Courses"
                        value={searchTerm}
                        onChange={handleSearchChange}
                    />
                    <i className='bx bx-search-alt-2'></i>
                </div>
                <select className='select-course' value={selectedDifficulty} onChange={handleDifficultyChange}>
                    <option value="all">All Difficulties</option>
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                </select>
                <select className='select-course' value={selectedTopic} onChange={handleTopicChange}>
                    <option value="all">All Topics</option>
                    {/* Add options for available topics based on your data */}
                </select>
            </div>
            <div className='card-container'>
                {filteredCourses.map((course) => (
                    <CourseCard {... course}
                    />
                ))}
            </div>
        </div>
    )
}

export default Courses








// import React, { useEffect, useState } from 'react'
// import './Courses.css'
// import CourseCard from '../../components/CourseCard/CourseCard'
// import axios from 'axios';

// const Courses = () => {
//   const [courses, setCourses] = useState([]);
//   useEffect(() => {
//       Load();
//   }, []);
  
//   async function Load() {
//       const result = await axios.get("http://127.0.0.1:8000/courses/get_all_courses");
//       setCourses(result.data);
//       setFilteredCourses(result.data)
//   }
//   const [searchTerm, setSearchTerm] = useState('');
//   const [selectedDifficulty, setSelectedDifficulty] = useState('all');
//   const [selectedTopic, setSelectedTopic] = useState('all');
//   const [filteredCourses, setFilteredCourses] = useState([]);
//   const handleSearchChange = (event) => {
//     setSearchTerm(event.target.value.toLowerCase()); 
//   };
//   const handleDifficultyChange = (event) => {
//     setSelectedDifficulty(event.target.value);
//   };
//   const handleTopicChange = (event) => {
//     setSelectedTopic(event.target.value);
//   };
//   const applyFilters = () => {
//     let filteredData = courses;
//     if (searchTerm) {
//       filteredData = filteredData.filter((course) =>
//         course.title.toLowerCase().includes(searchTerm)
//       );
//     }
//     // Filter by difficulty (if not "all")
//     if (selectedDifficulty !== 'all') {
//       filteredData = filteredData.filter(
//         (course) => course.difficulty === selectedDifficulty
//       );
//     }
//     // Filter by topic (if not "all")
//     if (selectedTopic !== 'all') {
//       filteredData = filteredData.filter((course) => course.topic === selectedTopic);
//     }
//     setFilteredCourses(filteredData);
//   };
//   // Call applyFilters whenever filters change
//   useEffect(() => {
//     applyFilters();
//   }, [searchTerm, selectedDifficulty, selectedTopic]);

//   return (
//       <div className='courses'>
//           <h1>Courses</h1>
//           <div className='search-filter-container'>
//               <div className='input-box'>
//                   <input
//                       type="text"
//                       placeholder="Search Courses"
//                       value={searchTerm}
//                       onChange={handleSearchChange}
//                   />
//                   <i className='bx bx-search-alt-2'></i>
//               </div>
//               <select className='select-course' value={selectedDifficulty} onChange={handleDifficultyChange}>
//                   <option value="all">All Difficulties</option>
//                   <option value="Beginner">Beginner</option>
//                   <option value="Intermediate">Intermediate</option>
//                   <option value="Advanced">Advanced</option>
//               </select>
//               <select className='select-course' value={selectedTopic} onChange={handleTopicChange}>
//                   <option value="all">All Topics</option>
//                   {/* Add options for available topics based on your data */}
//               </select>
//           </div>
//           <div className='card-container'>
//               {filteredCourses.map((course) => (
//                   <CourseCard
//                       key={course.id}
//                       id={course.id}
//                       title={course.title}
//                       description={course.description}
//                       cover={course.image}
//                   />
//                 ))
//               }
//           </div>
//       </div>
//   )
// }

// export default Courses