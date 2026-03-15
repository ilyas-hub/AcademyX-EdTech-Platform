import toast from 'react-hot-toast'
import { catalogData } from '../apis'
import { apiConnector } from '../apiconnector'

export const getCatalogaPageData = async (categoryId) => {
  let result = []
  try {
    const response = await apiConnector(
      'POST',
      catalogData.CATALOGPAGEDATA_API,
      { categoryId }
    )

    if (!response?.data?.success)
      throw new Error('Could not Fetch Category page data')

    result = response?.data
  } catch (error) {
    toast.error(error.message)
    result = error.response?.data
  }
  return result
}
