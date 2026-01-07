import type { APIRoute } from "astro";
import { auth } from "../../lib/auth";

export const all: APIRoute = async (context) => {
    const db = context.locals.runtime.env.DB;
    if (!db) {
        return new Response("Database binding not found", { status: 500 });
    }

    // Auth handler needs the request structure
    return auth(db).handler(context.request);
};
