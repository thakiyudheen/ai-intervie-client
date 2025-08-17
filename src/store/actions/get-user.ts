import { createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "@/axios";
import { IUser } from "../slices/user";

export const getUser = createAsyncThunk<IUser, void, { rejectValue: string }>(
  "auth/getUser",
  async (_, thunkAPI) => {
    try {
      const response = await api.get("/auth/getUser"); 
      return response.data.data as IUser;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error?.response?.data?.message ?? "Failed to fetch user"
      );
    }
  }
);
