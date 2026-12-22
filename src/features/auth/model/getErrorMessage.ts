const messages: Record<number, string> = {
    400: 'Перевірте дані',
    401: 'Неверний email або пароль',
    403: 'Підтвердіть свій email, щоб увійти',
    409: 'Цій email вже зайнятий',
    429: 'Багато спроб, спробуйте пізніше',
};

export const getErrorMessage = (error: unknown) => {
    if (typeof error === 'object' && error !== null && 'status' in error)

        if (status === 'FETCH_ERROR' || status === 'TIMEOUT_ERROR') {
            return 'Нема звязку з сервером.';
        }

        if (typeof status === 'number') {
            return messages[status] ?? 'Помилка сервера';
        }
        return 'Щось пішло не так';
    };

