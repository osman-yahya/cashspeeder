import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import UserService from '../bridge/UserService'

// Async thunks
export const signupUser = createAsyncThunk(
  'auth/signup',
  async ({ tckno, firstName, lastName, email, password }, { rejectWithValue }) => {
    try {
      const response = await UserService.signup(tckno, firstName, lastName, email, password)
      return response
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Signup failed')
    }
  }
)

export const loginUser = createAsyncThunk(
  'auth/login',
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const response = await UserService.login(email, password)
      return response
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Login failed')
    }
  }
)

export const getUserInfo = createAsyncThunk(
  'auth/getUserInfo',
  async (_, { rejectWithValue }) => {
    try {
      const response = await UserService.getUserinfo()
      return response
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Failed to get user info')
    }
  }
)

export const logoutUser = createAsyncThunk(
  'auth/logout',
  async (_, { rejectWithValue }) => {
    try {
      await UserService.logout()
      return null
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message || 'Logout failed')
    }
  }
)

const initialState = {
  // User data
  user: null,
  isAuthenticated: false,
  
  // Loading states
  loading: false,
  
  // Error state
  error: null,
  
  // Success messages (optional)
  successMessage: null
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // Clear error
    clearError: (state) => {
      state.error = null
    },
    
    // Clear success message
    clearSuccessMessage: (state) => {
      state.successMessage = null
    },
    
    // Clear all messages
    clearMessages: (state) => {
      state.error = null
      state.successMessage = null
    },
    
    // Set user (for hydrating from localStorage, etc.)
    setUser: (state, action) => {
      state.user = action.payload
      state.isAuthenticated = !!action.payload
    },
    
    // Update user profile field
    updateUserField: (state, action) => {
      const { field, value } = action.payload
      if (state.user) {
        state.user[field] = value
      }
    },
    markAuthenticationFailed: (state) => {
    state.user = null
    state.isAuthenticated = false
    state.error = 'Authentication required'
    },
    // Reset auth state
    resetAuth: () => initialState
  },
  
  extraReducers: (builder) => {
    // Signup cases
    builder
      .addCase(signupUser.pending, (state) => {
        state.loading = true
        state.error = null
        state.successMessage = null
      })
      .addCase(signupUser.fulfilled, (state, action) => {
        state.loading = false
        state.error = null
        state.successMessage = 'Account created successfully! Please log in.'
        // Don't auto-login after signup, let user login manually
        // If you want auto-login, uncomment below:
        // state.user = action.payload
        // state.isAuthenticated = true
      })
      .addCase(signupUser.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
        state.successMessage = null
      })
      
    
    // Login cases
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true
        state.error = null
        state.successMessage = null
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false
        state.error = null
        state.user = action.payload
        state.isAuthenticated = true
        state.successMessage = 'Login successful!'
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
        state.user = null
        state.isAuthenticated = false
        state.successMessage = null
      })
    
    // Get user info cases
    builder
      .addCase(getUserInfo.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(getUserInfo.fulfilled, (state, action) => {
        state.loading = false
        state.error = null
        state.user = action.payload
        state.isAuthenticated = true
      })
      .addCase(getUserInfo.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
        state.user = null
        state.isAuthenticated = false
      })
      
    // Logout cases
    builder
      .addCase(logoutUser.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(logoutUser.fulfilled, (state) => {
        // Reset to initial state on successful logout
        Object.assign(state, initialState)
        state.successMessage = 'Logged out successfully'
      })
      .addCase(logoutUser.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
        // Even if logout fails on server, clear local state
        state.user = null
        state.isAuthenticated = false
      })
  }
})

// Export actions
export const {
  clearError,
  clearSuccessMessage,
  clearMessages,
  setUser,
  updateUserField,
  resetAuth,
  markAuthenticationFailed 
} = authSlice.actions

// Selectors
export const selectUser = (state) => state.auth.user
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated
export const selectLoading = (state) => state.auth.loading
export const selectError = (state) => state.auth.error
export const selectSuccessMessage = (state) => state.auth.successMessage

// User field selectors (safe with null checks)
export const selectUserEmail = (state) => state.auth.user?.email || ''
export const selectUserFirstName = (state) => state.auth.user?.first_name || ''
export const selectUserLastName = (state) => state.auth.user?.last_name || ''
export const selectUserFullName = (state) => {
  const user = state.auth.user
  return user ? `${user.first_name} ${user.last_name}`.trim() : ''
}
export const selectUserTckno = (state) => state.auth.user?.tckno || ''
export const selectUserIsStaff = (state) => state.auth.user?.is_staff || false

export default authSlice.reducer