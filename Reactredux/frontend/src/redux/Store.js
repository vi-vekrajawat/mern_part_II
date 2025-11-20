// import {configureStore} from "@reduxjs/toolkit"
// import Slice from "./Slice"
// const Store = configureStore({
//     reducer:{
//         dataUser:Slice
//     }

// })

// export default Store

// import { configureStore } from "@reduxjs/toolkit";
// import Slice from "./Slice"
// const Store = configureStore({
//     reducer:{
//         dataUser:Slice
//     }
// })

// export default Store


import { configureStore } from "@reduxjs/toolkit";

import Slice from "./Slice"

const store = configureStore({
    reducer:{
        dataUser:Slice
    }
})

export default store