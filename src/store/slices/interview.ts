import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { fetchAnsewrs } from "../actions/get-answer";
import { fetchSessions } from "../actions/get-sessions";
import { getQuestions } from "../actions/get-questions";
import { createSession } from "../actions/create-session";
import toast from "react-hot-toast";
import { deleteSession } from "../actions/delete-session";

export interface ISession {
  _id?: string;
  userId?: string;
  role: string;
  experience: number;
  topicsToFocus: string;
  noOfQuestions: number;
  createdAt?: Date;
}

export type TQuestions = {
  question: string;
  answer: string;
};

export interface IExplantion {
  title: string;
  explanation: string;
}

interface InterviewState {
  loading: boolean;
  answerLoading: boolean;
  error: string | null;
  questions: TQuestions[];
  answers: IExplantion | null;
  sessions: ISession[];
}

const initialState: InterviewState = {
  loading: false,
  answerLoading: false,
  error: null,
  questions: [],
  answers: null,
  sessions: [],
};

const interviewSlice = createSlice({
  name: "interview",
  initialState,
  reducers: {
    clearQuestions: (state) => {
      state.questions = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // fetch session
      .addCase(fetchSessions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        fetchSessions.fulfilled,
        (state, action: PayloadAction<ISession[]>) => {
          state.loading = false;
          state.sessions = action.payload;
        }
      )
      .addCase(fetchSessions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch sessions.";
        toast.error(state.error);
      })

      // create sesoion
      .addCase(createSession.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        createSession.fulfilled,
        (state, action: PayloadAction<ISession>) => {
          state.loading = false;
          state.sessions.push(action.payload);
          toast.success("Session created successfully");
        }
      )
      .addCase(createSession.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch sessions.";
        toast.error("Error while creating session");
      })

      .addCase(deleteSession.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        deleteSession.fulfilled,
        (state, action: PayloadAction<{ sessionId: string }>) => {
          const { sessionId } = action.payload;
          state.loading = false;
          state.sessions = state.sessions.filter((el) => el._id !== sessionId);
        }
      )
      .addCase(deleteSession.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to delete session.";
      })

      // fetch Questions
      .addCase(getQuestions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        getQuestions.fulfilled,
        (state, action: PayloadAction<TQuestions[]>) => {
          state.loading = false;
          state.questions = action.payload;
        }
      )
      .addCase(getQuestions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch questoins.";
      })

      // Answer fetching
      .addCase(fetchAnsewrs.pending, (state) => {
        state.answerLoading = true;
        state.error = null;
      })
      .addCase(
        fetchAnsewrs.fulfilled,
        (state, action: PayloadAction<IExplantion>) => {
          state.answerLoading = false;
          state.answers = action.payload;
        }
      )
      .addCase(fetchAnsewrs.rejected, (state, action) => {
        state.answerLoading = false;
        state.error = action.payload || "Failed to fetch answer.";
      });
  },
});

export const { clearQuestions } = interviewSlice.actions;
export default interviewSlice.reducer;
