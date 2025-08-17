import { createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "@/axios";
import { ISession } from "../slices/interview";
import { AddsessionForm } from "@/core/interfaces/interview";

export const createSession = createAsyncThunk<
  ISession,
  AddsessionForm,
  { rejectValue: string }
>("interview/create-session", async (params, thunkAPI) => {
  try {
    const response = await api.post("/ai/sessions",params);

    return response.data.data ;
  } catch (error) {
    return thunkAPI.rejectWithValue(
      (error as Error).message ?? "Failed to fetch interview questions"
    );
  }
});
