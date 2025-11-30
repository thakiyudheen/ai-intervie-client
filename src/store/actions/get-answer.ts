import { createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "@/axios";
import { IExplantion } from "../interfaces";

export const getInterviewAnswers = createAsyncThunk<
  IExplantion,
  { question: string },
  { rejectValue: string }
>("interview/getInterviewAnswers", async (params, thunkAPI) => {
  try {
    const response = await api.get("/ai/session/explanation", {
      params,
    });
    return response.data ;
  } catch (error) {
    return thunkAPI.rejectWithValue(
      (error as Error).message ?? "Failed to fetch interview questions"
    );
  }
});
