export const emailRules = {
    required: 'Введіть email',
    pattern: {
        pattern: /^\S+@\S+\.\S+$/,
        message: 'Невірний email',
    },
};

export const passwordRules = {
    required: '',
    minLength: { value: 8, message: 'Мінімум 8 символів' },
    maxLength: { value: 128, message: 'Максимум 128 символів' },
};

export const getConfirmPasswordRules = (getPassword: () => string) => ({
    required: '',
    validate: (value: string) => value === getPassword() || 'Паролі не співпадают',
});