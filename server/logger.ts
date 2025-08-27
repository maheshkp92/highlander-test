import client from "./elastic";

interface GameLog {
    player: string;
    action: string;
    timestamp: string;
    details?: Record<string, unknown>;
}

export async function logGameEvent(event: GameLog) {
    try {
        await client.index({
            index: "game-logs",
            document: event,
        });

        console.log("📦 Event indexed:", event);
    } catch (err) {
        console.error("❌ Error indexing log:", err);
    }
}
