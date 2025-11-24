export const AppRouteConstants = {
  HOME: "/",
  LOGIN: "/authentication/login",
  SIGNUP: "/authentication/signup",
  sessoin: "/session",
  viewQuestions: (sessionId: string) => `/questions/${sessionId}`,
  FORGOT_PASSWORD: "/authentication/forgot-password",
  SESSION_CREATE: "/session/create",
  SESSION_HISTORY: "/session/history",
} as const;
