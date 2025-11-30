import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { sigupUser } from "../actions/signup";
import { loginUser } from "../actions/login";
import { getUser } from "../actions/get-user";
import { logoutUser } from "../actions/logout";
import toast from "react-hot-toast";

import { IUser } from "../interfaces";
import {
  AsyncState,
  createAsyncState,
  setError,
  setPending,
  setSuccess,
} from "../helper/async-state";

interface IAuthState {
  user: AsyncState<IUser | null>;
}
const initialState: IAuthState = {
  user: createAsyncState<IUser | null>(null),
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logoutLocal: (state) => {
      state.user.data = null;
      state.user.error = null;
      toast.success("Logged out");
    },
  },

  extraReducers: (builder) => {
    builder

      // SIGNUP
      .addCase(sigupUser.pending, (state) => {
        setPending(state.user);
      })
      .addCase(sigupUser.fulfilled, (state, action: PayloadAction<IUser>) => {
        setSuccess(state.user, action.payload);
        toast.success("Signup successful!");
      })
      .addCase(sigupUser.rejected, (state, action) => {
        setError(state.user, action.payload);
        toast.error(state.user.error!);
      })

      // LOGIN
      .addCase(loginUser.pending, (state) => {
        setPending(state.user);
      })
      .addCase(loginUser.fulfilled, (state, action: PayloadAction<IUser>) => {
        setSuccess(state.user, action.payload);
        toast.success("Login successful!");
      })
      .addCase(loginUser.rejected, (state, action) => {
        setError(state.user, action.payload);
        toast.error(state.user.error!);
      })

      // GET USER SESSION
      .addCase(getUser.pending, (state) => {
        setPending(state.user);
      })
      .addCase(getUser.fulfilled, (state, action: PayloadAction<IUser>) => {
        console.log("this is user", action.payload);
        
        setSuccess(state.user, action.payload);
      })
      .addCase(getUser.rejected, (state, action) => {
        setError(state.user, action.payload);
      })

      // SERVER LOGOUT
      .addCase(logoutUser.pending, (state) => {
        setPending(state.user);
      })
      .addCase(logoutUser.fulfilled, (state) => {
        setSuccess(state.user, null);
        toast.success("Logged out successfully");
      })
      .addCase(logoutUser.rejected, (state, action) => {
        setError(state.user, action.payload);
        toast.error(state.user.error!);
      });
  },
});

export const { logoutLocal } = authSlice.actions;
export default authSlice.reducer;
