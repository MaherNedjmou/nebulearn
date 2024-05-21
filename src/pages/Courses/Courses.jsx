// <<<<<<< HEAD
// // import React from 'react'
// =======
// import { useEffect, useState } from 'react'
// import './Courses.css'
// import CourseCard from '../../components/CourseCard/CourseCard'
// import ParticlesComponent from '../../components/ParticlesBg/ParticlesBg'

// const Courses = () => {
//     const courses = [
//         {
//             id: 1,
//             title: 'Course 1',
//             cover: 'https://images.pexels.com/photos/1624487/pexels-photo-1624487.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
//             description: 'This is the first course',
//             topic: 'Programming Language',
//             difficulty: 'Beginner',
//             enrolled: true
//         },
//         {
//             id: 2,
//             title: 'Course 2',
//             cover: 'https://images.pexels.com/photos/1624484/pexels-photo-1624484.jpeg?',
//             description: 'This is the second course',
//             topic: 'Web Development',
//             difficulty: 'Intermediate',
//             enrolled: false
//         },
//         {
//             id: 3,
//             title: 'Course 3',
//             description: 'This is the third course',
//             cover: 'https://images.pexels.com/photos/1624481/pexels-photo-1624481.jpeg?',
//             difficulty: 'Advanced',
//             topic: 'Programming Language',
//             enrolled: true
//         },
//         {
//             id: 4,
//             title: 'Course 4',
//             description: 'This is the fourth course',
//             cover: 'https://images.pexels.com/photos/1624482/pexels-photo-1624482.jpeg?',
//             difficulty: 'Advanced',
//             topic: 'Web Development',
//             enrolled: false
//         },
//         {
//             id: 5,
//             title: 'Course 5',
//             description: 'This is the fifth course',
//             cover: 'https://images.pexels.com/photos/1624483/pexels-photo-1624483.jpeg?',
//             difficulty: 'Advanced',
//             topic: 'Programming Language',
//             enrolled: true
//         },
//         {
//             id: 6,
//             title: 'Course 6',
//             description: 'This is the sixth course',
//             cover: 'https://images.pexels.com/photos/1624485/pexels-photo-1624485.jpeg?',
//             difficulty: 'Advanced',
//             topic: 'Data Science',
//             enrolled: false
//         }
//     ]

//     const [searchTerm, setSearchTerm] = useState('');
//     const [selectedDifficulty, setSelectedDifficulty] = useState('all');
//     const [selectedTopic, setSelectedTopic] = useState('all');
//     const [filteredCourses, setFilteredCourses] = useState(courses);
  
//     const handleSearchChange = (event) => {
//       setSearchTerm(event.target.value.toLowerCase()); // Ensure case-insensitive search
//     };
  
//     const handleDifficultyChange = (event) => {
//       setSelectedDifficulty(event.target.value);
//     };
  
//     const handleTopicChange = (event) => {
//       setSelectedTopic(event.target.value);
//     };
  
//     const applyFilters = () => {
//       let filteredData = courses;
  
//       // Filter by search term
//       if (searchTerm) {
//         filteredData = filteredData.filter((course) =>
//           course.title.toLowerCase().includes(searchTerm)
//         );
//       }
  
//       // Filter by difficulty (if not "all")
//       if (selectedDifficulty !== 'all') {
//         filteredData = filteredData.filter(
//           (course) => course.difficulty === selectedDifficulty
//         );
//       }
  
//       // Filter by topic (if not "all")
//       if (selectedTopic !== 'all') {
//         filteredData = filteredData.filter((course) => course.topic === selectedTopic);
//       }
  
//       setFilteredCourses(filteredData);
//     };
  
//     // Call applyFilters whenever filters change
//     useEffect(() => {
//       applyFilters();
//     }, [searchTerm, selectedDifficulty, selectedTopic]);
//     return (
//         <div className='courses'>
//             <h1>Courses</h1>
//             <div className='search-filter-container'>
//                 <div className='input-box'>
//                     <input
//                         type="text"
//                         placeholder="Search Courses"
//                         value={searchTerm}
//                         onChange={handleSearchChange}
//                     />
//                     <i className='bx bx-search-alt-2'></i>
//                 </div>
//                 <select className='select-course' value={selectedDifficulty} onChange={handleDifficultyChange}>
//                     <option value="all">All Difficulties</option>
//                     <option value="Beginner">Beginner</option>
//                     <option value="Intermediate">Intermediate</option>
//                     <option value="Advanced">Advanced</option>
//                 </select>
//                 <select className='select-course' value={selectedTopic} onChange={handleTopicChange}>
//                     <option value="all">All Topics</option>
//                     {/* Add options for available topics based on your data */}
//                 </select>
//             </div>
//             <div className='card-container'>
//                 {filteredCourses.map((course) => (
//                     <CourseCard
//                         key={course.id}
//                         id={course.id}
//                         title={course.title}
//                         description={course.description}
//                         cover={course.cover}
//                         enrolled={course.enrolled}
//                     />
//                 ))}
//             </div>
//         </div>
//     )
// }

// export default Courses





// import React, { useEffect, useState } from 'react'
// import './Courses.css'
// import CourseCard from '../../components/CourseCard/CourseCard'
// import ParticlesComponent from '../../components/ParticlesBg/ParticlesBg'

// const Courses = () => {
//     const courses = [
//         {
//             id: 1,
//             title: 'Course 1',
//             cover: 'https://images.pexels.com/photos/1624487/pexels-photo-1624487.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
//             description: 'This is the first course',
//             enrolled: true
//         },
//         {
//             id: 2,
//             title: 'Course 2',
//             cover: 'https://images.pexels.com/photos/1624484/pexels-photo-1624484.jpeg?',
//             description: 'This is the second course',
//             enrolled: false
//         },
//         {
//             id: 3,
//             title: 'Course 3',
//             description: 'This is the third course',
//         },
//         {
//             id: 4,
//             title: 'Course 4',
//             description: 'This is the fourth course',
//         },
//         {
//             id: 5,
//             title: 'Course 5',
//             description: 'This is the fifth course',
//         },
//         {
//             id: 6,
//             title: 'Course 6',
//             description: 'This is the sixth course',
//         }
//     ]
//     return (
//         <div className='courses'>
//             <ParticlesComponent/>
//             <h1>Courses</h1>
//             <div className='card-container'>
//                 {courses.map((course) => (
//                     <CourseCard key={course.id} id={course.id} title={course.title} description={course.description} cover={course.cover} enrolled={course.enrolled}/>
//                 ))}
//             </div>
//         </div>
//     )
// }

// export default Courses





import React, { useEffect, useState } from 'react'
import './Courses.css'
import CourseCard from '../../components/CourseCard/CourseCard'
import ParticlesComponent from '../../components/ParticlesBg/ParticlesBg'
import axios from 'axios';

const Courses = () => {
    const [courses, setCourses] = useState([]);

    useEffect(() => {
        Load();
    }, []);
    
    async function Load() {
        const result = await axios.get("http://127.0.0.1:8000/courses/get_all_courses");
        setCourses(result.data);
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
      applyFilters();
    }, [searchTerm, selectedDifficulty, selectedTopic]);

    return (
        <div className='courses'>
            <ParticlesComponent/>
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
                {courses.map((course) => (
                    <CourseCard
                        key={course.id}
                        id={course.id}
                        title={course.title}
                        description={course.description}
                        cover={course.image}
                    />
                ))}
            </div>
        </div>
    )
}

export default Courses