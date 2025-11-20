import {createSlice} from "@reduxjs/toolkit"

const slice = createSlice({
    name:"Message-Slice",
    initialState:{
        m1:"it is m1..",
        m2:"it is m2.."
    }
})
console.log(slice.reducer)
export default slice.reducer