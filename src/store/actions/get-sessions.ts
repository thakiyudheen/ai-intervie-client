import { createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "@/axios";
import { ISession } from "../interfaces";

export const getInterviewSessions = createAsyncThunk<
  ISession[],
  void,
  { rejectValue: string }
>("interview/getInterviewSessions", async (params, thunkAPI) => {
  try {
    const response = await api.get("/ai/sessions");
    return response.data.data;
  } catch (error) {
    return thunkAPI.rejectWithValue(
      error?.response?.data?.message ?? "Failed to fetch session"
    );
  }
});
