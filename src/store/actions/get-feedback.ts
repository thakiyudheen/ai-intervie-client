import { createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "@/axios";
import { IInterviewFeedback } from "../interfaces";

export const getInterviewFeedBack = createAsyncThunk<
  IInterviewFeedback,
  { sessionId: string;},
  { rejectValue: string }
>("interview/get-interview-feedback", async (params, thunkAPI) => {
  try {
    const { sessionId } = params;
    const response = await api.get(`/ai/session/${sessionId}/feedback`);

    return response.data;
  } catch (error) {
    return thunkAPI.rejectWithValue(
      (error as Error).message ?? "Failed to fetch interview questions"
    );
  }
});
