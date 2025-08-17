import { configureStore } from "@reduxjs/toolkit";
import interviewReducer from "./slices/interview";
import userReducer from "./slices/user";

export const store = configureStore({
  reducer: {
    interview:interviewReducer,
    user:userReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
