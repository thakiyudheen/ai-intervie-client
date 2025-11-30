export const AppRouteConstants = {
  HOME: "/",
  LOGIN: "/authentication/login",
  SIGNUP: "/authentication/signup",
  sessoin: "/sessions",
  viewInterviewPanel: (sessionId: string) => `/stream/${sessionId}`,
  interviewLobby: (sessionId: string) => `/interview/${sessionId}`,
  viewQuestions: (sessionId: string) => `/questions/${sessionId}`,
  viewFeedback: (sessionId: string) => `/feedback/${sessionId}`,
  FORGOT_PASSWORD: "/authentication/forgot-password",
  SESSION_CREATE: "/session/create",
  SESSION_HISTORY: "/session/history",
} as const;
