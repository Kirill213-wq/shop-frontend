import type { FetchBaseQueryError } from "@reduxjs/toolkit/query";

// спільний текст для помилок мережі та сервера
export function getErrorMessage(error: unknown): string {
	const { status } = error as FetchBaseQueryError;

	if (status === "FETCH_ERROR" || status === "TIMEOUT_ERROR") {
		return "Не вдалося з'єднатися із сервером";
	}
	if (typeof status === "number" && status >= 500) {
		return "Помилка сервера. Спробуйте пізніше";
	}
	return "Щось пішло не так. Спробуйте ще раз";
}
