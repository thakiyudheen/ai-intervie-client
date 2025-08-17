import { createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "@/axios";
import { TQuestions } from "../slices/interview";

export const getQuestions = createAsyncThunk<
  TQuestions[],
  { sessionId: string },
  { rejectValue: string }
>("interview/fetchQuestions", async (params, thunkAPI) => {
  try {
    const response = await api.get(`/ai/sessions/${params.sessionId}`);
    return response.data;
  } catch (error) {
    return thunkAPI.rejectWithValue(
      (error as Error).message ?? "Failed to fetch interview questions"
    );
  }
});
