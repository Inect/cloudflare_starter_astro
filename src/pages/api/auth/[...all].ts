import type { APIRoute } from "astro";
import { auth } from "../../../lib/auth";

// IMPORTANT: Use uppercase ALL to handle all HTTP methods (GET, POST, etc.)
export const ALL: APIRoute = async (context) => {
    const db = context.locals.runtime.env.DB;
    if (!db) {
        return new Response("Database binding not found", { status: 500 });
    }

    try {
        return await auth(db, context.locals.runtime.env).handler(context.request);
    } catch (error) {
        console.error("Auth handler error:", error);
        return new Response(JSON.stringify({
            error: "Authentication error",
            message: error instanceof Error ? error.message : "Unknown error"
        }), {
            status: 500,
            headers: { "Content-Type": "application/json" }
        });
    }
};
