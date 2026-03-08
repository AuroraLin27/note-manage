import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
  name: "userInfo",
  initialState: {
    info: {},
  },
  reducers: {
    setInfo: (state, action) => {
      state.info = action.payload;
    },
    removeInfo: (state) => {
      state.info = {};
    },
  },
});

export const { setInfo, removeInfo } = userSlice.actions;
export default userSlice.reducer;
