import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { getUserEnrolledCourses } from '../services/operations/profileAPI'
import { HiOutlineShoppingBag, HiOutlineBookOpen } from 'react-icons/hi2'
import { Link } from 'react-router-dom'

const PurchaseHistory = () => {
  const { token } = useSelector((state) => state.auth)
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchPurchases = async () => {
      setLoading(true)
      try {
        const res = await getUserEnrolledCourses(token)
        if (res) setCourses(res)
      } catch (error) {
      }
      setLoading(false)
    }
    fetchPurchases()
  }, [token])

  const totalSpent = courses.reduce((acc, c) => acc + (c.price || 0), 0)

  if (loading) {
    return (
      <div className='flex items-center justify-center h-[50vh]'>
        <div className='spinner'></div>
      </div>
    )
  }

  return (
    <div>
      <h1 className='text-2xl font-bold text-richblack-5 mb-6'>
        Purchase History
      </h1>

      {/* Summary */}
      <div className='grid grid-cols-2 gap-4 mb-6'>
        <div className='flex items-center gap-4 rounded-lg bg-richblack-800 p-5'>
          <div className='flex items-center justify-center h-12 w-12 rounded-full bg-yellow-900/30 text-yellow-400'>
            <HiOutlineShoppingBag className='text-2xl' />
          </div>
          <div>
            <p className='text-2xl font-bold text-richblack-5'>
              {courses.length}
            </p>
            <p className='text-xs text-richblack-400'>Courses Purchased</p>
          </div>
        </div>
        <div className='flex items-center gap-4 rounded-lg bg-richblack-800 p-5'>
          <div className='flex items-center justify-center h-12 w-12 rounded-full bg-emerald-900/30 text-emerald-400'>
            <span className='text-2xl font-bold'>    <span className='text-caribbeangreen-100'> ₹</span></span>
          </div>
          <div>
            <p className='text-2xl font-bold text-richblack-5'>
              ₹{totalSpent.toLocaleString('en-IN')}
            </p>
            <p className='text-xs text-richblack-400'>Total Spent</p>
          </div>
        </div>
      </div>

      {/* Purchases Table */}
      {courses.length === 0 ? (
        <div className='flex flex-col items-center justify-center py-20 rounded-lg bg-richblack-800'>
          <div className='flex items-center justify-center w-16 h-16 rounded-full bg-richblack-700 mb-4'>
            <HiOutlineBookOpen className='text-3xl text-richblack-400' />
          </div>
          <h2 className='text-lg font-semibold text-richblack-5 mb-1'>
            No purchases yet
          </h2>
          <p className='text-sm text-richblack-300 mb-4'>
            Explore our catalog and enroll in your first course.
          </p>
          <Link
            to='/catalog/web-development'
            className='rounded-md bg-yellow-50 px-5 py-2.5 text-sm font-semibold text-richblack-900'
          >
            Browse Courses
          </Link>
        </div>
      ) : (
        <div className='rounded-lg bg-richblack-800 p-6'>
          <div className='overflow-x-auto'>
            <table className='w-full text-sm text-left'>
              <thead className='text-xs text-richblack-400 border-b border-richblack-700'>
                <tr>
                  <th className='pb-3 pr-4'>Course</th>
                  <th className='pb-3 pr-4'>Price</th>
                  <th className='pb-3 pr-4'>Progress</th>
                  <th className='pb-3'>Status</th>
                </tr>
              </thead>
              <tbody className='text-richblack-100'>
                {courses.map((course) => {
                  const progress = course.progressPercentage || 0
                  return (
                    <tr
                      key={course._id}
                      className='border-b border-richblack-700/50'
                    >
                      <td className='py-4 pr-4'>
                        <div className='flex items-center gap-3'>
                          <img
                            src={course.thumbnail}
                            alt={course.courseName}
                            className='h-12 w-20 rounded object-cover bg-richblack-700'
                          />
                          <div className='min-w-0'>
                            <p className='text-sm font-medium text-richblack-5 truncate max-w-[250px]'>
                              {course.courseName}
                            </p>
                            <p className='text-xs text-richblack-400'>
                              {course.totalDuration || 'Self-paced'}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className='py-4 pr-4 font-medium'>
                        ₹{course.price?.toLocaleString('en-IN')}
                      </td>
                      <td className='py-4 pr-4'>
                        <div className='flex items-center gap-2'>
                          <div className='h-1.5 w-24 rounded-full bg-richblack-700'>
                            <div
                              className='h-full rounded-full bg-yellow-50 transition-all'
                              style={{ width: `${progress}%` }}
                            />
                          </div>
                          <span className='text-xs text-richblack-400'>
                            {progress}%
                          </span>
                        </div>
                      </td>
                      <td className='py-4'>
                        <span
                          className={`text-xs px-2 py-0.5 rounded-full ${
                            progress === 100
                              ? 'bg-emerald-900/40 text-emerald-400'
                              : progress > 0
                              ? 'bg-blue-900/40 text-blue-400'
                              : 'bg-richblack-700 text-richblack-300'
                          }`}
                        >
                          {progress === 100
                            ? 'Completed'
                            : progress > 0
                            ? 'In Progress'
                            : 'Not Started'}
                        </span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}

export default PurchaseHistory
