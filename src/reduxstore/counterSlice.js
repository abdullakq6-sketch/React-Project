// contextapi
// file-global (provider)
// multiple pages
// eg - theme , user , author , cart , product , ....
// main - (themeprovider(app)themeprovider)
//  (userprovider(app)userprovider)
// (authorprovider(app)authorprovider)

// redux - npm
// store
// auth
// user
// theme
//  3 (store , switch , constants , reducers , actions , state)
// redeux toolkit kt (RTK)
// (actions , reducers , state) 

// ---reduxs counter---
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  value: 0,
};

const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    increment: (state) => {
      state.value += 1;
    },
    decrement: (state) => {
      state.value -= 1;
    },
    reset: (state) => {
      state.value = 0;
    },
  },
});

export const { increment, decrement, reset } = counterSlice.actions;
export default counterSlice.reducer;