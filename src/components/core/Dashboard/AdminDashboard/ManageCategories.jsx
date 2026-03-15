import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { apiConnector } from '../../../../services/apiconnector'
import { courseEndpoints, categories as catApis } from '../../../../services/apis'
import toast from 'react-hot-toast'
import { HiOutlineTrash } from 'react-icons/hi2'

export default function ManageCategories() {
  const { token } = useSelector((state) => state.auth)
  const [categoriesList, setCategoriesList] = useState([])
  const [loading, setLoading] = useState(false)
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')

  const fetchCategories = async () => {
    setLoading(true)
    try {
      const res = await apiConnector('GET', catApis.CATEGORIES_API)
      if (res?.data?.success) {
        setCategoriesList(res.data.data)
      }
    } catch (error) {
      toast.error('Failed to fetch categories')
    }
    setLoading(false)
  }

  useEffect(() => {
    fetchCategories()
  }, [])

  const handleCreate = async (e) => {
    e.preventDefault()
    if (!name.trim()) {
      toast.error('Category name is required')
      return
    }
    const toastId = toast.loading('Creating...')
    try {
      const res = await apiConnector(
        'POST',
        courseEndpoints.CREATE_CATEGORY_API,
        { name: name.trim(), description: description.trim() },
        { Authorization: `Bearer ${token}` }
      )
      if (res?.data?.success) {
        toast.success('Category created')
        setName('')
        setDescription('')
        fetchCategories()
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Failed to create category')
    }
    toast.dismiss(toastId)
  }

  const handleDelete = async (categoryId, categoryName) => {
    if (!window.confirm(`Delete "${categoryName}"? This cannot be undone.`)) {
      return
    }
    const toastId = toast.loading('Deleting...')
    try {
      const res = await apiConnector(
        'DELETE',
        courseEndpoints.DELETE_CATEGORY_API,
        { categoryId },
        { Authorization: `Bearer ${token}` }
      )
      if (res?.data?.success) {
        toast.success('Category deleted')
        fetchCategories()
      }
    } catch (error) {
      toast.error(
        error?.response?.data?.message || 'Failed to delete category'
      )
    }
    toast.dismiss(toastId)
  }

  return (
    <div>
      <h1 className='text-2xl font-bold text-richblack-5 mb-6'>
        Manage Categories
      </h1>

      {/* Create Category Form */}
      <form
        onSubmit={handleCreate}
        className='rounded-lg bg-richblack-800 p-6 mb-8'
      >
        <h2 className='text-lg font-semibold text-richblack-5 mb-4'>
          Add New Category
        </h2>
        <div className='flex flex-col lg:flex-row gap-4'>
          <div className='flex-1'>
            <label className='text-sm text-richblack-300 mb-1 block'>
              Name *
            </label>
            <input
              type='text'
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder='e.g. Web Development'
              className='w-full rounded-md bg-richblack-700 px-4 py-2.5 text-sm text-richblack-5 outline-none border border-richblack-600 focus:border-yellow-50'
            />
          </div>
          <div className='flex-1'>
            <label className='text-sm text-richblack-300 mb-1 block'>
              Description
            </label>
            <input
              type='text'
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder='Brief description of this category'
              className='w-full rounded-md bg-richblack-700 px-4 py-2.5 text-sm text-richblack-5 outline-none border border-richblack-600 focus:border-yellow-50'
            />
          </div>
          <div className='flex items-end'>
            <button
              type='submit'
              className='rounded-md bg-yellow-50 px-5 py-2.5 text-sm font-semibold text-richblack-900'
            >
              Create
            </button>
          </div>
        </div>
      </form>

      {/* Categories List */}
      <div className='rounded-lg bg-richblack-800 p-6'>
        <h2 className='text-lg font-semibold text-richblack-5 mb-4'>
          All Categories ({categoriesList.length})
        </h2>

        {loading ? (
          <div className='flex justify-center py-10'>
            <div className='spinner'></div>
          </div>
        ) : categoriesList.length === 0 ? (
          <p className='text-richblack-400 text-center py-10'>
            No categories found.
          </p>
        ) : (
          <div className='overflow-x-auto'>
            <table className='w-full text-sm text-left'>
              <thead className='text-xs text-richblack-400 border-b border-richblack-700'>
                <tr>
                  <th className='pb-3 pr-4'>Name</th>
                  <th className='pb-3 pr-4'>Description</th>
                  <th className='pb-3 pr-4'>Courses</th>
                  <th className='pb-3 w-16'>Action</th>
                </tr>
              </thead>
              <tbody className='text-richblack-100'>
                {categoriesList.map((cat) => (
                  <tr
                    key={cat._id}
                    className='border-b border-richblack-700/50'
                  >
                    <td className='py-3 pr-4 font-medium text-richblack-5'>
                      {cat.name}
                    </td>
                    <td className='py-3 pr-4 text-richblack-300 max-w-[300px] truncate'>
                      {cat.description || '—'}
                    </td>
                    <td className='py-3 pr-4'>
                      <span className='text-xs px-2 py-0.5 rounded-full bg-richblack-700 text-richblack-200'>
                        {cat.courses?.length || 0}
                      </span>
                    </td>
                    <td className='py-3'>
                      <button
                        onClick={() => handleDelete(cat._id, cat.name)}
                        className='text-pink-300 hover:text-pink-100 transition-colors p-1'
                        title='Delete category'
                      >
                        <HiOutlineTrash className='text-lg' />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}
