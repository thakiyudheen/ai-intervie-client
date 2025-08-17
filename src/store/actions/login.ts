import { createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "@/axios";
import { IUser } from "../slices/user";
import { AuthFormValues } from "@/core/interfaces/auth-interfaces";

export const loginUser = createAsyncThunk<
  IUser,
  AuthFormValues,
  { rejectValue: string }
>("auth/login", async (params, thunkAPI) => {
  try {
    const response = await api.post("/auth/login", {
      ...params,
    });
    return response.data.data;
  } catch (error) {
    console.log("this is teh resposnse>>>>>>>>>>>>>>>>>>>>>>>>>>>>>111",error );
    return thunkAPI.rejectWithValue(
      error?.response?.data?.message ?? "Failed to fetch user"
    );
  }
});
