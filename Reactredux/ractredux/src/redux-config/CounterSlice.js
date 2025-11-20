// redux-config/CounterSlice.js
import { createSlice } from "@reduxjs/toolkit";

const slice = createSlice({
    name: "Counter-slice",
    initialState: {
        counter: 100,
        evenCounter: 0,
        oddCounter: 1,
    },
    reducers: {
        incrementCounter: (state) => {
            state.counter += 1;
        },
        incrementEvenCounter: (state) => {
            state.evenCounter += 2;
        },
        incrementOddCounter: (state) => {
            state.oddCounter += 2;
        }
    }
});

// ✅ Export actions
export const { incrementCounter, incrementEvenCounter, incrementOddCounter } = slice.actions;

// ✅ Export reducer
export default slice.reducer;
