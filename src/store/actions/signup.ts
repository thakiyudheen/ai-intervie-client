import { createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "@/axios";
import { IUser } from "../interfaces";
import { TSignUpUserForm } from "../interfaces/user";

export const sigupUser = createAsyncThunk<
  IUser,
  TSignUpUserForm,
  { rejectValue: string }
>("auth/signup", async (params, thunkAPI) => {
  try {
    const response = await api.post("/auth/signup", {
      ...params,
    });
   
    return response.data.data;
  } catch (error) {
    return thunkAPI.rejectWithValue(
      (error as Error).message ?? "Failed to fetch interview questions"
    );
  }
});
