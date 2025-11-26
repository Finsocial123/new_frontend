import { createSlice } from "@reduxjs/toolkit";

const loadingSlice = createSlice({
  name: "loading",
  initialState: false,
  reducers: {
    loadingComplete: () => true,
  },
});

export const { loadingComplete } = loadingSlice.actions;
export default loadingSlice.reducer;
