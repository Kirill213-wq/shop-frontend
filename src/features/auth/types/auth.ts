export type LoginRequest = {
	email: string;
	password: string;
};

export type RegisterRequest = {
	firstName: string;
	email: string;
	password: string;
};

export type RegisterValues = RegisterRequest & {
	confirmPassword: string; // тільки для перевірки у формі, на сервер не йде
};

export type ResendVerificationRequest = {
	email: string;
};

export type VerifyEmailRequest = {
	token: string;
};
