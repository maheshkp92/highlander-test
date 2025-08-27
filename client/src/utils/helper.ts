export function generateTraceId() {
    return Math.random().toString(36).substring(2, 15) + Date.now();
}

// Add this function in your React app (e.g., src/utils/logger.ts)
export async function sendLogToServer(message: string, traceId: string, extra?: any) {
    await fetch("/api/log", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "X-Trace-Id": traceId,
        },
        body: JSON.stringify({ message, traceId, ...extra }),
    });
}