import { createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "@/axios";
import { TQuestions } from "../interfaces/explanation";


export const getInterviewQuestions = createAsyncThunk<
  TQuestions,
  { sessionId: string },
  { rejectValue: string }
>("interview/getInterviewQuestions", async (params, thunkAPI) => {
  try {
    const response = await api.get(`/ai/sessions/${params.sessionId}`);
    return response.data;
  } catch (error) {
    return thunkAPI.rejectWithValue(
      (error as Error).message ?? "Failed to fetch interview questions"
    );
  }
});
