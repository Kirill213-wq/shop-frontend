const sessionEvents = new EventTarget();

export function emitSessionExpired(): void {
    sessionEvents.dispatchEvent(new Event("auth:session-expired"));
}

export function onSessionExpired(listener: () => void): () => void {
    const handler = () => listener();
    sessionEvents.addEventListener("auth:session-expired", handler)

    return () => {
        sessionEvents.removeEventListener("auth:session-expired", handler);
    };
}