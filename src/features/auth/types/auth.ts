export interface RegisterRequest {
    email: string;
    password: string;
}

export interface RegisterFormValues extends RegisterRequest {
    confirmPassword: string;
}

export type LoginRequest = RegisterRequest

export interface VerifyEmailRequest {
    token: string;
}

export interface ResendVerificationRequest {
    email: string;
}