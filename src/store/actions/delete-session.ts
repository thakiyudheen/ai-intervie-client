import { createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "@/axios";

export const deleteSession = createAsyncThunk<
  { sessionId: string },
  { sessionId: string },
  { rejectValue: string }
>("interview/deleteSession", async (params, thunkAPI) => {
  try {
    const response = await api.delete(`/ai/sessions/${params.sessionId}`);
    return { sessionId: response.data?.data };
  } catch (error) {
    return thunkAPI.rejectWithValue(
      (error as Error).message ?? "Failed to fetch interview questions"
    );
  }
});
