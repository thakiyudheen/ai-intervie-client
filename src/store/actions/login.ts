import { createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "@/axios";
import { IUser } from "../interfaces";
import { TLoginUserForm } from "../interfaces/user";

export const loginUser = createAsyncThunk<
  IUser,
  TLoginUserForm,
  { rejectValue: string }
>("auth/login", async (params, thunkAPI) => {
  try {
    const response = await api.post("/auth/login", {
      ...params,
    });
    return response.data.data;
  } catch (error) {
    return thunkAPI.rejectWithValue(
      error?.response?.data?.message ?? "Failed to fetch user"
    );
  }
});
