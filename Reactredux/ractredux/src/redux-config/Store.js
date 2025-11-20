// redux-config/Store.js
import MessageSlice from "./MessageSlice";
import CounterSlice from "./CounterSlice";
import { configureStore } from "@reduxjs/toolkit";

const Store = configureStore({
    reducer: {
        DataMessage: MessageSlice,
        DataCounter: CounterSlice, // ✅ now enabled
    }
});

export default Store;
