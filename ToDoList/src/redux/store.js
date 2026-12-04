import { configureStore } from "@reduxjs/toolkit";
import themeSliceReducer from "./themeSlice";
import inputSliceReducer from "./inputSlice";

export const store = configureStore({
  reducer: {
    lightTheme: themeSliceReducer,
    lists: inputSliceReducer,
  },
});
