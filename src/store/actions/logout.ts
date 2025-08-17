import { createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "@/axios";

export const logoutUser = createAsyncThunk<
  void,
  void,
  { rejectValue: string }
>("auth/logout", async (params, thunkAPI) => {
  try {
    const response = await api.post("/auth/logout");
    console.log("this is teh resposnse>>>>>>>>>>>>>>>>>>>>>>>>>>>>>",response );
    
    return response.data.data;
  } catch (error) {
    
    return thunkAPI.rejectWithValue(
      (error as Error).message ?? "Failed to fetch interview questions"
    );
  }
});
