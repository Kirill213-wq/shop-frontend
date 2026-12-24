// правила для полів форми, такі самі як у zod-схемі бекенду
export const nameRules = {
	validate: (value: string) => value.trim() !== "" || "Введіть ім'я",
	maxLength: { value: 100, message: "Ім'я занадто довге" },
};

export const emailRules = {
	required: "Введіть email",
	pattern: {
		value: /^\s*[^\s@]+@[^\s@]+\.[^\s@]+\s*$/,
		message: "Некоректний email",
	},
};

export const newPasswordRules = {
	required: "Введіть пароль",
	minLength: { value: 8, message: "Мінімум 8 символів" },
	maxLength: { value: 128, message: "Пароль занадто довгий" },
};
