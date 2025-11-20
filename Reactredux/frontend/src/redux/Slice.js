import { createSlice } from "@reduxjs/toolkit";
const Slice = createSlice({
  name: "userSlice",
  initialState: {
    userInfo: {}
  },
  reducers: {
    setUserData: (state, action) => {
      state.userInfo = action.payload
    },
   
  }
})

export const { setUserData } = Slice.actions

export default Slice.reducer


// import { createSlice } from "@reduxjs/toolkit";
// import { action } from "react";
// // import store from "./Store";

// const Slice = createSlice({
//   name:"userSlice",
//   initialState:{
//     useInfo:{}
//   },
//   reducers:{
//     setUserData:(state,action)=>{
//       state.useInfo=action.payload
//     }
//   }
// })

// export const {setUserData} = Slice.actions
// export default Slice.reducer