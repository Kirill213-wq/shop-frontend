export type User = {
	id: number;
	email: string;
	firstName: string | null;
};

export type UserResponse = {
	user: User;
};
