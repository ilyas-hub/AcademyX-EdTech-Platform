import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import IconBtn from '../../common/IconBtn'
import { VscAdd } from 'react-icons/vsc'
import { useSelector } from 'react-redux'
import { fetchInstructorCourses } from '../../../services/operations/courseDetailsAPI'
import CoursesTable from './InstructorCourses/CoursesTable'
const MyCourses = () => {
  const { token } = useSelector((state) => state.auth)
  const [courses, setCourses] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    const fetchCourses = async () => {
      const result = await fetchInstructorCourses(token)
      if (result) {
        setCourses(result)
      }
    }
    fetchCourses()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return (
    <div>
      <div className='flex items-center justify-between mb-14'>
        <h1 className='text-3xl font-medium text-richblack-5'>My Courses</h1>
        <IconBtn
          text='Add Course'
          onclick={() => navigate('/dashboard/add-course')}
        >
          <VscAdd />
        </IconBtn>
      </div>
      {courses && <CoursesTable courses={courses} setCourses={setCourses} />}
    </div>
  )
}

export default MyCourses
