import { configureStore } from '@reduxjs/toolkit'
import authReducer from './userSlice.jsx'

export default configureStore({
  reducer: {
    auth : authReducer,
  },
})