import React, { useEffect, useState, useCallback } from 'react'
import { useSelector } from 'react-redux'
import { apiConnector } from '../../../../services/apiconnector'
import { profileEndpoints } from '../../../../services/apis'
import toast from 'react-hot-toast'
import { HiOutlineTrash, HiChevronLeft, HiChevronRight } from 'react-icons/hi2'

export default function ManageUsers() {
  const { token } = useSelector((state) => state.auth)
  const [users, setUsers] = useState([])
  const [stats, setStats] = useState({ totalStudents: 0, totalInstructors: 0, totalUsers: 0 })
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 })
  const [loading, setLoading] = useState(false)
  const [filter, setFilter] = useState('All')

  const fetchUsers = useCallback(
    async (page = 1, filterType = filter) => {
      setLoading(true)
      try {
        const res = await apiConnector(
          'GET',
          `${profileEndpoints.GET_ALL_USERS_API}?page=${page}&limit=10&filter=${filterType}`,
          null,
          { Authorization: `Bearer ${token}` }
        )
        if (res?.data?.success) {
          const d = res.data.data
          setUsers(d.users)
          setStats({
            totalStudents: d.totalStudents,
            totalInstructors: d.totalInstructors,
            totalUsers: d.totalUsers,
          })
          setPagination(d.pagination)
        }
      } catch (error) {
        toast.error('Failed to load users')
      }
      setLoading(false)
    },
    [token, filter]
  )

  useEffect(() => {
    fetchUsers(1, filter)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter])

  const handleDelete = async (userId, userName) => {
    if (!window.confirm(`Delete user "${userName}"? This cannot be undone.`)) return
    const toastId = toast.loading('Deleting...')
    try {
      const res = await apiConnector(
        'DELETE',
        profileEndpoints.ADMIN_DELETE_USER_API,
        { userId },
        { Authorization: `Bearer ${token}` }
      )
      if (res?.data?.success) {
        toast.success('User deleted')
        fetchUsers(pagination.page, filter)
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Failed to delete user')
    }
    toast.dismiss(toastId)
  }

  const roleBadge = (type) => {
    const styles = {
      Student: 'bg-blue-900/40 text-blue-400',
      Instructor: 'bg-emerald-900/40 text-emerald-400',
      Admin: 'bg-pink-900/40 text-pink-400',
    }
    return styles[type] || 'bg-richblack-700 text-richblack-300'
  }

  const filterCards = [
    { label: 'Students', value: stats.totalStudents, type: 'Student' },
    { label: 'Instructors', value: stats.totalInstructors, type: 'Instructor' },
    { label: 'Total Users', value: stats.totalUsers, type: 'All' },
  ]

  return (
    <div>
      <h1 className='text-2xl font-bold text-richblack-5 mb-6'>Users</h1>

      {/* Summary Cards */}
      <div className='grid grid-cols-3 gap-4 mb-6'>
        {filterCards.map((card) => (
          <button
            key={card.type}
            onClick={() => setFilter(card.type)}
            className={`rounded-lg p-5 text-left transition-all ${
              filter === card.type
                ? 'bg-yellow-800 ring-1 ring-yellow-50'
                : 'bg-richblack-800 hover:bg-richblack-700'
            }`}
          >
            <p className='text-2xl font-bold text-richblack-5'>{card.value}</p>
            <p className='text-xs text-richblack-400'>{card.label}</p>
          </button>
        ))}
      </div>

      {/* Users Table */}
      <div className='rounded-lg bg-richblack-800 p-6'>
        <div className='flex items-center justify-between mb-4'>
          <h2 className='text-lg font-semibold text-richblack-5'>
            {filter === 'All' ? 'All Users' : `${filter}s`} ({pagination.total})
          </h2>
        </div>

        {loading ? (
          <div className='flex justify-center py-10'>
            <div className='spinner'></div>
          </div>
        ) : users.length === 0 ? (
          <p className='text-richblack-400 text-center py-10'>No users found.</p>
        ) : (
          <>
            <div className='overflow-x-auto'>
              <table className='w-full text-sm text-left'>
                <thead className='text-xs text-richblack-400 border-b border-richblack-700'>
                  <tr>
                    <th className='pb-3 pr-4'>User</th>
                    <th className='pb-3 pr-4'>Email</th>
                    <th className='pb-3 pr-4'>Role</th>
                    <th className='pb-3 pr-4'>Joined</th>
                    <th className='pb-3 w-16'>Action</th>
                  </tr>
                </thead>
                <tbody className='text-richblack-100'>
                  {users.map((user) => (
                    <tr key={user._id} className='border-b border-richblack-700/50'>
                      <td className='py-3 pr-4'>
                        <div className='flex items-center gap-3'>
                          <img
                            src={
                              user.image ||
                              `https://api.dicebear.com/7.x/initials/svg?seed=${user.firstName} ${user.lastName}`
                            }
                            alt=''
                            className='h-8 w-8 rounded-full object-cover bg-richblack-700'
                          />
                          <span className='text-richblack-5 font-medium'>
                            {user.firstName} {user.lastName}
                          </span>
                        </div>
                      </td>
                      <td className='py-3 pr-4 text-richblack-300'>{user.email}</td>
                      <td className='py-3 pr-4'>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${roleBadge(user.accountType)}`}>
                          {user.accountType}
                        </span>
                      </td>
                      <td className='py-3 pr-4 text-richblack-400 text-xs'>
                        {new Date(user.createdAt).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </td>
                      <td className='py-3'>
                        {user.accountType !== 'Admin' ? (
                          <button
                            onClick={() => handleDelete(user._id, `${user.firstName} ${user.lastName}`)}
                            className='text-pink-300 hover:text-pink-100 transition-colors p-1'
                            title='Delete user'
                          >
                            <HiOutlineTrash className='text-lg' />
                          </button>
                        ) : (
                          <span className='text-xs text-richblack-600'>—</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {pagination.totalPages > 1 && (
              <div className='flex items-center justify-between mt-6 pt-4 border-t border-richblack-700'>
                <p className='text-xs text-richblack-400'>
                  Page {pagination.page} of {pagination.totalPages} ({pagination.total} users)
                </p>
                <div className='flex items-center gap-2'>
                  <button
                    onClick={() => fetchUsers(pagination.page - 1, filter)}
                    disabled={pagination.page <= 1}
                    className='flex items-center gap-1 rounded-md bg-richblack-700 px-3 py-1.5 text-xs text-richblack-100 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-richblack-600 transition-colors'
                  >
                    <HiChevronLeft className='text-sm' /> Prev
                  </button>

                  {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map(
                    (pageNum) => (
                      <button
                        key={pageNum}
                        onClick={() => fetchUsers(pageNum, filter)}
                        className={`rounded-md px-3 py-1.5 text-xs transition-colors ${
                          pageNum === pagination.page
                            ? 'bg-yellow-50 text-richblack-900 font-semibold'
                            : 'bg-richblack-700 text-richblack-100 hover:bg-richblack-600'
                        }`}
                      >
                        {pageNum}
                      </button>
                    )
                  )}

                  <button
                    onClick={() => fetchUsers(pagination.page + 1, filter)}
                    disabled={pagination.page >= pagination.totalPages}
                    className='flex items-center gap-1 rounded-md bg-richblack-700 px-3 py-1.5 text-xs text-richblack-100 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-richblack-600 transition-colors'
                  >
                    Next <HiChevronRight className='text-sm' />
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
