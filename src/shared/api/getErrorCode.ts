import type { FetchBaseQueryError } from "@reduxjs/toolkit/query";

// бекенд кладе код помилки в поле data: { message: "...", data: "EMAIL_TAKEN" }
export function getErrorCode(error: FetchBaseQueryError): string | undefined {
	const body = error.data as { data?: string } | undefined;
	return body?.data;
}
