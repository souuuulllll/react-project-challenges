import { createSlice } from "@reduxjs/toolkit";

const inputSlice = createSlice({
  name: "lists",
  initialState: [],
  reducers: {
    addList: (state, action) => {
      state.push(action.payload);
    },
  },
});
export const { addList } = inputSlice.actions;
export default inputSlice.reducer;
