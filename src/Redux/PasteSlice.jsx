import { createSlice } from '@reduxjs/toolkit'
import { act } from 'react'
const initialState={
    pastes:localStorage.getItem("pastes")
    ?JSON.parse(localStorage.getItem("pastes"))
    :[]
}
export const PasteSlice = createSlice({
  name: 'pastes',
  initialState: {
    value: 0,
  },
  reducers: {
    addToPaste: (state,action) => {
      
    },
    updateToPaste: (state,action) => {
      
    },
     resretAllPaste: (state, action) => {
       
    },
    removeFromPaste :(state,action)=>
    {

    },
  },
})

// Action creators are generated for each case reducer function
export const { addToPaste,     updateToPaste, resretAllPaste, removeFromPaste } = PasteSlice.actions

export default PasteSlice.reducer