import React from 'react'
import './CourseManagement.css'

const CourseManagement = () => {
  return (
    <div className='course-management'>
      <div className='course-management-header'>
      <button>filter
            ICON
          </button>
      <form className='search-bar-courses'>
          <input type="text" name="search" id="" placeholder='search for courses'/>
          <input type="submit" value="search" />
        </form>
        <form className='drop-filter'>
          
        </form>
        <button>add course</button>
      </div>
      <div className='course-management-body'>
        <h1>Course Management</h1>
      </div>    
    </div>
  )
}

export default CourseManagement