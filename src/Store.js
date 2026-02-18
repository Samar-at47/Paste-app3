import { configureStore } from '@reduxjs/toolkit'
import PasteReducer from './Redux/PasteSlice'
export default configureStore({
  reducer: {
    pastes: PasteReducer
  },
})