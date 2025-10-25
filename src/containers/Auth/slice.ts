import { createSlice } from "@reduxjs/toolkit";
import type { AuthState } from "./types";
import { authApi } from "./api";

export const initialState: AuthState = {
  profile: {name: "AA", lastname: "ssd", email: "fhgbjn"},
  //profile: null,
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
    builder.addMatcher(authApi.endpoints.verifyEmail.matchFulfilled, (state, action) => {
      console.log(action)
      localStorage.setItem("refreshToken", action.payload.refresh_token);
      localStorage.setItem("accessToken", action.payload.access_token);
    });
  },
});
