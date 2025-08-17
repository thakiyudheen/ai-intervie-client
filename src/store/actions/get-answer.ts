import { createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "@/axios";
import { IExplantion } from "../slices/interview";

export const fetchAnsewrs = createAsyncThunk<
  IExplantion,
  { question: string },
  { rejectValue: string }
>("interview/fetch-answers", async (params, thunkAPI) => {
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
