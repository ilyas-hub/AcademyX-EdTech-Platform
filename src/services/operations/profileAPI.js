import { profileEndpoints } from '../apis'
import { logout } from './authAPI'
import { setLoading, setUser } from '../../slices/profileSlice'
import { apiConnector } from '../apiconnector'
import toast from 'react-hot-toast'

const {
  GET_USER_DETAILS_API,
  GET_USER_ENROLLED_COURSES_API,
  GET_INSTRUCTOR_DATA_API,
  GET_ADMIN_DASHBOARD_API,
} = profileEndpoints

export function getUserDetails(token, navigate) {
  return async (dispatch) => {
    // removed toast.loading — pages have their own spinners
    dispatch(setLoading(true))
    try {
      const response = await apiConnector('GET', GET_USER_DETAILS_API, null, {
        Authorization: `Bearer ${token}`,
      })

      if (!response.data.success) {
        throw new Error(response.data.message)
      }
      const userImage = response.data.data.image
        ? response.data.data.image
        : `https://api.dicebear.com/5.x/initials/svg?seed=${response.data.data.firstName} ${response.data.data.lastName}`
      dispatch(setUser({ ...response.data.data, image: userImage }))
    } catch (error) {
      dispatch(logout(navigate))
      toast.error('Could Not Get User Details')
    }
      dispatch(setLoading(false))
  }
}

export async function getUserEnrolledCourses(token) {
  // removed toast.loading — pages have their own spinners
  let result = []
  try {
    const response = await apiConnector(
      'GET',
      GET_USER_ENROLLED_COURSES_API,
      null,
      {
        Authorization: `Bearer ${token}`,
      }
    )

    if (!response.data.success) {
      throw new Error(response.data.message)
    }
    result = response.data.data
  } catch (error) {
    toast.error('Could Not Get Enrolled Courses')
  }
  return result
}

export async function getAdminDashboard(token) {
  // removed toast.loading — pages have their own spinners
  let result = null
  try {
    const response = await apiConnector('GET', GET_ADMIN_DASHBOARD_API, null, {
      Authorization: `Bearer ${token}`,
    })
    if (response?.data?.success) {
      result = response.data.data
    }
  } catch (error) {
    toast.error('Could not load admin dashboard')
  }
  return result
}

export async function getInstructorData(token) {
  // removed toast.loading — pages have their own spinners
  let result = []
  try {
    const response = await apiConnector('GET', GET_INSTRUCTOR_DATA_API, null, {
      Authorization: `Bearer ${token}`,
    })
    result = response?.data?.courses
  } catch (error) {
    toast.error('Could not Get Instructor Data')
  }
  return result
}
