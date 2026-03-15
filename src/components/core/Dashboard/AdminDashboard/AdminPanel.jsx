import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { getAdminDashboard } from '../../../../services/operations/profileAPI'
import {
  HiOutlineUsers,
  HiOutlineAcademicCap,
  HiOutlineBookOpen,
  HiOutlineSquares2X2,
  HiOutlineCurrencyRupee,
  HiOutlineUserGroup,
  HiChevronLeft,
  HiChevronRight,
  HiArrowTrendingUp,
} from 'react-icons/hi2'

const COURSES_PER_PAGE = 5

export default function AdminPanel() {
  const { token } = useSelector((state) => state.auth)
  const [loading, setLoading] = useState(false)
  const [data, setData] = useState(null)
  const [coursePage, setCoursePage] = useState(1)

  useEffect(() => {
    ;(async () => {
      setLoading(true)
      const result = await getAdminDashboard(token)
      if (result) setData(result)
      setLoading(false)
    })()
  }, [token])

  if (loading) {
    return (
      <div className='flex items-center justify-center h-[50vh]'>
        <div className='spinner'></div>
      </div>
    )
  }

  if (!data) {
    return (
      <p className='text-center text-richblack-300 mt-20'>
        Failed to load dashboard data.
      </p>
    )
  }

  const stats = [
    {
      label: 'Total Students',
      value: data.totalStudents,
      icon: <HiOutlineUsers className='text-2xl' />,
      color: 'bg-blue-900/30 text-blue-400',
      link: '/dashboard/users',
    },
    {
      label: 'Total Instructors',
      value: data.totalInstructors,
      icon: <HiOutlineAcademicCap className='text-2xl' />,
      color: 'bg-emerald-900/30 text-emerald-400',
      link: '/dashboard/users',
    },
    {
      label: 'Total Courses',
      value: data.totalCourses,
      icon: <HiOutlineBookOpen className='text-2xl' />,
      color: 'bg-yellow-900/30 text-yellow-400',
    },
    {
      label: 'Categories',
      value: data.totalCategories,
      icon: <HiOutlineSquares2X2 className='text-2xl' />,
      color: 'bg-purple-900/30 text-purple-400',
      link: '/dashboard/categories',
    },
    {
      label: 'Total Revenue',
      value: `₹${data.totalRevenue?.toLocaleString('en-IN')}`,
      icon: <HiOutlineCurrencyRupee className='text-2xl' />,
      color: 'bg-pink-900/30 text-pink-400',
    },
    {
      label: 'Total Enrollments',
      value: data.totalEnrollments,
      icon: <HiOutlineUserGroup className='text-2xl' />,
      color: 'bg-cyan-900/30 text-cyan-400',
    },
  ]

  // Courses pagination
  const totalCoursePages = Math.ceil(
    (data.courseStats?.length || 0) / COURSES_PER_PAGE
  )
  const paginatedCourses = data.courseStats?.slice(
    (coursePage - 1) * COURSES_PER_PAGE,
    coursePage * COURSES_PER_PAGE
  )

  // Top instructors by revenue
  const instructorMap = {}
  data.courseStats?.forEach((c) => {
    const key = c.instructor?._id
    if (!key) return
    if (!instructorMap[key]) {
      instructorMap[key] = {
        name: `${c.instructor?.firstName} ${c.instructor?.lastName}`,
        courses: 0,
        students: 0,
        revenue: 0,
      }
    }
    instructorMap[key].courses++
    instructorMap[key].students += c.studentsEnrolled
    instructorMap[key].revenue += c.revenue
  })
  const topInstructors = Object.values(instructorMap)
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 5)

  // Top courses by enrollment
  const topCourses = [...(data.courseStats || [])]
    .sort((a, b) => b.studentsEnrolled - a.studentsEnrolled)
    .slice(0, 5)

  return (
    <div>
      <h1 className='text-2xl font-bold text-richblack-5 mb-6'>
        Admin Dashboard
      </h1>

      {/* Stats Grid */}
      <div className='grid grid-cols-2 lg:grid-cols-3 gap-4 mb-8'>
        {stats.map((stat, i) => {
          const Card = (
            <div className='flex items-center gap-4 rounded-lg bg-richblack-800 p-5 hover:bg-richblack-700 transition-colors'>
              <div
                className={`flex items-center justify-center h-12 w-12 rounded-full ${stat.color}`}
              >
                {stat.icon}
              </div>
              <div>
                <p className='text-2xl font-bold text-richblack-5'>
                  {stat.value}
                </p>
                <p className='text-xs text-richblack-400'>{stat.label}</p>
              </div>
            </div>
          )
          return stat.link ? (
            <Link key={i} to={stat.link}>
              {Card}
            </Link>
          ) : (
            <div key={i}>{Card}</div>
          )
        })}
      </div>

      {/* Middle Row: Categories + Top Instructors + Top Courses */}
      <div className='grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6'>
        {/* Category Breakdown */}
        <div className='rounded-lg bg-richblack-800 p-6'>
          <div className='flex items-center justify-between mb-4'>
            <h2 className='text-lg font-semibold text-richblack-5'>
              Categories
            </h2>
            <Link
              to='/dashboard/categories'
              className='text-xs text-yellow-50 hover:underline'
            >
              Manage
            </Link>
          </div>
          <div className='space-y-3'>
            {data.categoryStats?.map((cat, i) => {
              const maxCount = Math.max(
                ...data.categoryStats.map((c) => c.courseCount),
                1
              )
              return (
                <div key={i}>
                  <div className='flex items-center justify-between mb-1'>
                    <span className='text-sm text-richblack-100'>
                      {cat.name}
                    </span>
                    <span className='text-xs font-medium text-yellow-50'>
                      {cat.courseCount}
                    </span>
                  </div>
                  <div className='h-1.5 rounded-full bg-richblack-700'>
                    <div
                      className='h-full rounded-full bg-yellow-50 transition-all'
                      style={{
                        width: `${(cat.courseCount / maxCount) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Top Instructors */}
        <div className='rounded-lg bg-richblack-800 p-6'>
          <div className='flex items-center gap-2 mb-4'>
            <HiArrowTrendingUp className='text-emerald-400' />
            <h2 className='text-lg font-semibold text-richblack-5'>
              Top Instructors
            </h2>
          </div>
          <div className='space-y-3'>
            {topInstructors.map((inst, i) => (
              <div key={i} className='flex items-center justify-between'>
                <div>
                  <p className='text-sm text-richblack-5'>{inst.name}</p>
                  <p className='text-xs text-richblack-400'>
                    {inst.courses} courses · {inst.students} students
                  </p>
                </div>
                <span className='text-sm font-semibold text-emerald-400'>
                  ₹{inst.revenue.toLocaleString('en-IN')}
                </span>
              </div>
            ))}
            {topInstructors.length === 0 && (
              <p className='text-sm text-richblack-400'>No data yet</p>
            )}
          </div>
        </div>

        {/* Top Courses */}
        <div className='rounded-lg bg-richblack-800 p-6'>
          <div className='flex items-center gap-2 mb-4'>
            <HiArrowTrendingUp className='text-blue-400' />
            <h2 className='text-lg font-semibold text-richblack-5'>
              Popular Courses
            </h2>
          </div>
          <div className='space-y-3'>
            {topCourses.map((course, i) => (
              <div key={course._id} className='flex items-start gap-3'>
                <span className='text-xs font-bold text-richblack-400 mt-0.5 w-4'>
                  {i + 1}
                </span>
                <div className='flex-1 min-w-0'>
                  <p className='text-sm text-richblack-5 truncate'>
                    {course.courseName}
                  </p>
                  <p className='text-xs text-richblack-400'>
                    {course.studentsEnrolled} enrolled · ₹
                    {course.revenue.toLocaleString('en-IN')}
                  </p>
                </div>
              </div>
            ))}
            {topCourses.length === 0 && (
              <p className='text-sm text-richblack-400'>No courses yet</p>
            )}
          </div>
        </div>
      </div>

      {/* Recent Users */}
      <div className='rounded-lg bg-richblack-800 p-6 mb-6'>
        <div className='flex items-center justify-between mb-4'>
          <h2 className='text-lg font-semibold text-richblack-5'>
            Recent Users
          </h2>
          <Link
            to='/dashboard/users'
            className='text-xs text-yellow-50 hover:underline'
          >
            View All
          </Link>
        </div>
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-3'>
          {data.recentUsers?.map((user) => (
            <div
              key={user._id}
              className='flex items-center gap-3 rounded-md bg-richblack-700/50 p-3'
            >
              <img
                src={
                  user.image ||
                  `https://api.dicebear.com/7.x/initials/svg?seed=${user.firstName} ${user.lastName}`
                }
                alt={user.firstName}
                className='h-9 w-9 rounded-full object-cover bg-richblack-700'
              />
              <div className='flex-1 min-w-0'>
                <p className='text-sm text-richblack-5 truncate'>
                  {user.firstName} {user.lastName}
                </p>
                <p className='text-xs text-richblack-400 truncate'>
                  {user.email}
                </p>
              </div>
              <span
                className={`text-xs px-2 py-0.5 rounded-full ${
                  user.accountType === 'Instructor'
                    ? 'bg-emerald-900/40 text-emerald-400'
                    : user.accountType === 'Admin'
                    ? 'bg-pink-900/40 text-pink-400'
                    : 'bg-blue-900/40 text-blue-400'
                }`}
              >
                {user.accountType}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* All Courses Table with Pagination */}
      <div className='rounded-lg bg-richblack-800 p-6'>
        <h2 className='text-lg font-semibold text-richblack-5 mb-4'>
          All Courses ({data.courseStats?.length || 0})
        </h2>
        <div className='overflow-x-auto'>
          <table className='w-full text-sm text-left'>
            <thead className='text-xs text-richblack-400 border-b border-richblack-700'>
              <tr>
                <th className='pb-3 pr-4'>Course</th>
                <th className='pb-3 pr-4'>Instructor</th>
                <th className='pb-3 pr-4'>Price</th>
                <th className='pb-3 pr-4'>Students</th>
                <th className='pb-3 pr-4'>Revenue</th>
                <th className='pb-3'>Status</th>
              </tr>
            </thead>
            <tbody className='text-richblack-100'>
              {paginatedCourses?.map((course) => (
                <tr
                  key={course._id}
                  className='border-b border-richblack-700/50'
                >
                  <td className='py-3 pr-4 max-w-[200px] truncate text-richblack-5'>
                    {course.courseName}
                  </td>
                  <td className='py-3 pr-4 text-richblack-300'>
                    {course.instructor?.firstName} {course.instructor?.lastName}
                  </td>
                  <td className='py-3 pr-4'>₹{course.price}</td>
                  <td className='py-3 pr-4'>{course.studentsEnrolled}</td>
                  <td className='py-3 pr-4 text-yellow-50'>
                       <span className='text-caribbeangreen-100'> ₹</span>{course.revenue?.toLocaleString('en-IN')}
                  </td>
                  <td className='py-3'>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full ${
                        course.status === 'Published'
                          ? 'bg-emerald-900/40 text-emerald-400'
                          : 'bg-yellow-900/40 text-yellow-400'
                      }`}
                    >
                      {course.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalCoursePages > 1 && (
          <div className='flex items-center justify-between mt-4 pt-4 border-t border-richblack-700'>
            <p className='text-xs text-richblack-400'>
              Page {coursePage} of {totalCoursePages}
            </p>
            <div className='flex items-center gap-2'>
              <button
                onClick={() => setCoursePage((p) => Math.max(1, p - 1))}
                disabled={coursePage <= 1}
                className='flex items-center gap-1 rounded-md bg-richblack-700 px-3 py-1.5 text-xs text-richblack-100 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-richblack-600 transition-colors'
              >
                <HiChevronLeft className='text-sm' /> Prev
              </button>
              {Array.from({ length: totalCoursePages }, (_, i) => i + 1).map(
                (p) => (
                  <button
                    key={p}
                    onClick={() => setCoursePage(p)}
                    className={`rounded-md px-3 py-1.5 text-xs transition-colors ${
                      p === coursePage
                        ? 'bg-yellow-50 text-richblack-900 font-semibold'
                        : 'bg-richblack-700 text-richblack-100 hover:bg-richblack-600'
                    }`}
                  >
                    {p}
                  </button>
                )
              )}
              <button
                onClick={() =>
                  setCoursePage((p) => Math.min(totalCoursePages, p + 1))
                }
                disabled={coursePage >= totalCoursePages}
                className='flex items-center gap-1 rounded-md bg-richblack-700 px-3 py-1.5 text-xs text-richblack-100 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-richblack-600 transition-colors'
              >
                Next <HiChevronRight className='text-sm' />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
