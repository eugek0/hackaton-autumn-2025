// src/containers/Auth/selectors.ts
import type { RootState } from "@/core/store/store";
import { createSelector } from "@reduxjs/toolkit";

export const authSelector = (state: RootState) => state.auth;

export const isAuthenticatedSelector = createSelector(
  authSelector,
  (state) => !!state.profile
);

export const userSelector = createSelector(authSelector, (state) => state.profile)