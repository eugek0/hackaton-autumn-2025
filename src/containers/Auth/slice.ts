import { createSlice } from "@reduxjs/toolkit";
import type { AuthState } from "./types";
import { authApi } from "./api";

export const initialState: AuthState = {
  profile: { id: 1, name: "eugene", lastname: "kobelev", email: "test" },
  isProfileFetching: false,
};

export const authSlice = createSlice({
  name: "authSlice",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addMatcher(authApi.endpoints.getProfile.matchPending, (state) => {
      state.isProfileFetching = true;
    });

    builder.addMatcher(authApi.endpoints.getProfile.matchFulfilled, (state, action) => {
      state.isProfileFetching = false;
      state.profile = action.payload;
    });

    builder.addMatcher(authApi.endpoints.getProfile.matchRejected, (state) => {
      state.isProfileFetching = false;
    });
  },
});
