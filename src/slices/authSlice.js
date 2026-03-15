import { createSlice } from '@reduxjs/toolkit'

const getStoredToken = () => {
  try {
    const stored = localStorage.getItem('token')
    if (!stored) return null
    return JSON.parse(stored)
  } catch {
    // If token is not valid JSON, remove it
    localStorage.removeItem('token')
    return null
  }
}

const initialState = {
  signupData: null,
  loading: false,
  token: getStoredToken(),
}

const authSlice = createSlice({
  name: 'auth',
  initialState: initialState,
  reducers: {
    setSignupData(state, value) {
      state.signupData = value.payload
    },
    setLoading(state, value) {
      state.loading = value.payload
    },
    setToken(state, value) {
      state.token = value.payload
    },
  },
})

export const { setSignupData, setLoading, setToken } = authSlice.actions

export default authSlice.reducer
