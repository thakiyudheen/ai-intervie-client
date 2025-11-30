import { createSlice } from "@reduxjs/toolkit";
import { IExplantion, IInterviewFeedback, ISession } from "../interfaces";
import { AsyncState, createAsyncState, setError, setPending, setSuccess } from "../helper/async-state";
import { getInterviewSessions } from "../actions/get-sessions";
import { createSession } from "../actions/create-session";
import { deleteSession } from "../actions/delete-session";
import { getInterviewQuestions } from "../actions/get-questions";
import { getInterviewAnswers } from "../actions/get-answer";
import { getInterviewFeedBack } from "../actions/get-feedback";

interface InterviewState {
  questions: AsyncState<string[]>;
  answer: AsyncState<IExplantion | null>;
  sessions: AsyncState<ISession[]>;
  sessionDetails: AsyncState<ISession | null>;
  feedback: AsyncState<IInterviewFeedback | null>;
}

const initialState: InterviewState = {
  questions: createAsyncState<string[]>([]),
  answer: createAsyncState<IExplantion | null>(null),
  sessions: createAsyncState<ISession[]>([]),
  sessionDetails: createAsyncState<ISession | null>(null),
  feedback: createAsyncState<IInterviewFeedback | null>(null),
};

const interviewSlice = createSlice({
  name: "interview",
  initialState,
  reducers: {
    clearQuestions: (state) => {
      state.questions = createAsyncState<string[]>([]);
    },
  },

  extraReducers: (builder) => {
    builder

      // Sessions
      .addCase(getInterviewSessions.pending, (state) => {
        setPending(state.sessions);
      })
      .addCase(getInterviewSessions.fulfilled, (state, action) => {
        setSuccess(state.sessions, action.payload);
      })
      .addCase(getInterviewSessions.rejected, (state, action) => {
        setError(state.sessions, action.payload);
      })

      // Create session
      .addCase(createSession.pending, (state) => {
        setPending(state.sessions);
      })
      .addCase(createSession.fulfilled, (state, action) => {
        state.sessions.isLoading = false;
        state.sessions.data.unshift(action.payload);
      })
      .addCase(createSession.rejected, (state, action) => {
        setError(state.sessions, action.payload);
      })

      // Delete session
      .addCase(deleteSession.pending, (state) => {
        setPending(state.sessions);
      })
      .addCase(deleteSession.fulfilled, (state, action) => {
        state.sessions.isLoading = false;
        state.sessions.data = state.sessions.data.filter(
          (el) => el._id !== action.payload.sessionId
        );
      })
      .addCase(deleteSession.rejected, (state, action) => {
        setError(state.sessions, action.payload);
      })

      // Questions
      .addCase(getInterviewQuestions.pending, (state) => {
        setPending(state.questions);
      })
      .addCase(getInterviewQuestions.fulfilled, (state, action) => {
        setSuccess(state.questions, action.payload);
      })
      .addCase(getInterviewQuestions.rejected, (state, action) => {
        setError(state.questions, action.payload);
      })

      // Answers
      .addCase(getInterviewAnswers.pending, (state) => {
        setPending(state.answer);
      })
      .addCase(getInterviewAnswers.fulfilled, (state, action) => {
        setSuccess(state.answer, action.payload);
      })
      .addCase(getInterviewAnswers.rejected, (state, action) => {
        setError(state.answer, action.payload);
      })

      // Feedback
      .addCase(getInterviewFeedBack.pending, (state) => {
        setPending(state.feedback);
      })
      .addCase(getInterviewFeedBack.fulfilled, (state, action) => {
        setSuccess(state.feedback, action.payload);
      })
      .addCase(getInterviewFeedBack.rejected, (state, action) => {
        setError(state.feedback, action.payload);
      });
  },
});

export const { clearQuestions } = interviewSlice.actions;
export default interviewSlice.reducer;
