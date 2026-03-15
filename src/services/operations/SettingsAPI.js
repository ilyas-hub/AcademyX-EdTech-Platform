import { logout } from './authAPI'
import { settingsEndpoints } from '../apis'
import { setUser } from '../../slices/profileSlice'
import { apiConnector } from '../apiconnector'
import toast from 'react-hot-toast'

const {
  UPDATE_DISPLAY_PICTURE_API,
  UPDATE_PROFILE_API,
  CHANGE_PASSWORD_API,
  DELETE_PROFILE_API,
} = settingsEndpoints

export function updateDisplayPicture(token, formData) {
  return async (dispatch) => {
    const toastId = toast.loading('Loading...')
    try {
      const response = await apiConnector(
        'PUT',
        UPDATE_DISPLAY_PICTURE_API,
        formData,
        {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${token}`,
        }
      )

      if (!response.data.success) {
        throw new Error(response.data.message)
      }
      toast.success('Display Picture Updated Successfully')
      dispatch(setUser(response.data.data))
    } catch (error) {
      toast.error('Could Not Update Display Picture')
    }
    toast.dismiss(toastId)
  }
}

export function updateProfile(token, formData) {
  return async (dispatch) => {
    const toastId = toast.loading('Loading...')
    try {
      const response = await apiConnector('PUT', UPDATE_PROFILE_API, formData, {
        Authorization: `Bearer ${token}`,
      })

      if (!response.data.success) {
        throw new Error(response.data.message)
      }
      const updatedUser = response.data.updatedUserDetails
      // Regenerate DiceBear avatar if image is initials-based (so it reflects the new name)
      const userImage =
        !updatedUser.image || updatedUser.image.includes('dicebear.com')
          ? `https://api.dicebear.com/7.x/initials/svg?seed=${updatedUser.firstName} ${updatedUser.lastName}&backgroundColor=00838f,00acc1,039be5,1e88e5,3949ab,43a047,5e35b1`
          : updatedUser.image
      dispatch(setUser({ ...updatedUser, image: userImage }))
      localStorage.setItem('user', JSON.stringify({ ...updatedUser, image: userImage }))
      toast.success('Profile Updated Successfully')
    } catch (error) {
      toast.error('Could Not Update Profile')
    }
    toast.dismiss(toastId)
  }
}

export async function changePassword(token, formData) {
  const toastId = toast.loading('Loading...')
  try {
    const response = await apiConnector('POST', CHANGE_PASSWORD_API, formData, {
      Authorization: `Bearer ${token}`,
    })

    if (!response.data.success) {
      throw new Error(response.data.message)
    }
    toast.success('Password Changed Successfully')
  } catch (error) {
    toast.error(error.response?.data?.message || 'Could not change password')
  }
  toast.dismiss(toastId)
}

export function deleteProfile(token, navigate) {
  return async (dispatch) => {
    const toastId = toast.loading('Loading...')
    try {
      const response = await apiConnector('DELETE', DELETE_PROFILE_API, null, {
        Authorization: `Bearer ${token}`,
      })

      if (!response.data.success) {
        throw new Error(response.data.message)
      }
      toast.success('Profile Deleted Successfully')
      dispatch(logout(navigate))
    } catch (error) {
      toast.error('Could Not Delete Profile')
    }
    toast.dismiss(toastId)
  }
}
