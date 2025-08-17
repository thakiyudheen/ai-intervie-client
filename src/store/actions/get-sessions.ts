import { createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "@/axios";
import { ISession } from "../slices/interview";

export const fetchSessions = createAsyncThunk<
  ISession[],
  void,
  { rejectValue: string }
>("interview/fetchSessions", async (params, thunkAPI) => {
  try {
    const response = await api.get("/ai/sessions");
    return response.data.data;
  } catch (error) {
    return thunkAPI.rejectWithValue(
      error?.response?.data?.message ?? "Failed to fetch session"
    );
  }
});
