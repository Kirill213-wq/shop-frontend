export async function getErrorCode(error: unknown) {
    if(!(typeof error === 'object' && error !== null)) {
        return undefined;
    }

    const record = error as Record<string, unknown>;

    if(typeof record.data === "string" && record.data.length > 0) {
        return record.data;
    }

    if(typeof record.code === "string" && record.code.length > 0) {
        return record.code;
    }

    return undefined;
}