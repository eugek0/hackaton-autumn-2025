import type { Nullable } from "@/core/generics";

export interface RegisterPayload {
  name: string;
  lastname: string;
  email: string;
  password: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export type GetProfileResponse = User;

export interface AuthState {
  profile: Nullable<User>;
  isProfileFetching: boolean;
}

export interface User {
  id: number;
  name: string;
  lastname: string;
  email: string;
}

export interface RegisterResponse {
  activated_link: string;
}

export type LoginResponse = RegisterResponse;

export interface VerifyEmailPayload {
  activated_link: string;
  code: string;
}

export interface SendRequestResetPasswordPayload {
  email: string;
}

export type SendRequestResetPasswordResponse = LoginResponse;

export interface ResetPasswordPayload {
  token: string;
  new_password: string;
}

export interface Tokens {
  access_token: string;
  refresh_token: string;
}

export type VerifyEmailResponse = Tokens;

export type RefreshResponse = Tokens;

