export const API_ENDPOINTS = {
  auth: {
    sendEmailVerification: '/api/auth/send-email-verification',
    confirmEmailVerification: '/api/auth/confirm-email-verification',
    register: '/api/auth/register',
    login: '/api/auth/login',
    forgotPassword: '/api/auth/forgot-password',
    resetPassword: '/api/auth/reset-password',
  },
} as const;
