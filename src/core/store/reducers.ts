import { authApi } from "@/containers/Auth/api";
import { authSlice } from "@/containers/Auth/slice";
import { combineReducers } from "@reduxjs/toolkit";

export const reducer = combineReducers({
  [authSlice.name]: authSlice.reducer,
  [authApi.reducerPath]: authApi.reducer,
});
