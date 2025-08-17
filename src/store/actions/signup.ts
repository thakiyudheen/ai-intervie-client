import { createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "@/axios";
import { IUser } from "../slices/user";
import { AuthFormValues } from "@/core/interfaces/auth-interfaces";

export const sigupUser = createAsyncThunk<
  IUser,
  AuthFormValues,
  { rejectValue: string }
>("auth/signup", async (params, thunkAPI) => {
  try {
    const response = await api.post("/auth/signup", {
      ...params,
    });
    return response.data;
  } catch (error) {
    return thunkAPI.rejectWithValue(
      (error as Error).message ?? "Failed to fetch interview questions"
    );
  }
});
