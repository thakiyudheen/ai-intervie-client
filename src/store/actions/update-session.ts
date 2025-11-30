import { createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "@/axios";
import { ISession } from "../interfaces";

export const updateSession = createAsyncThunk<
  ISession,
  { sessionId: string; conversation: Record<string, string>[] },
  { rejectValue: string }
>("interview/create-session", async (params, thunkAPI) => {
  try {
    const { sessionId, conversation } = params;
    const response = await api.put(`/ai/session/${sessionId}`, {
      conversation,
    });

    return response.data.data;
  } catch (error) {
    return thunkAPI.rejectWithValue(
      (error as Error).message ?? "Failed to fetch interview questions"
    );
  }
});
