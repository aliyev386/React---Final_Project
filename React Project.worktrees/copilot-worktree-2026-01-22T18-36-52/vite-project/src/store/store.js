import { configureStore } from '@reduxjs/toolkit'
import placesReducer from "./slices/placesSlice"
import adminReducer from './slices/adminSlice'

export const store = configureStore({
  reducer: {
    placesState: placesReducer,
    adminState: adminReducer,
  }
})
