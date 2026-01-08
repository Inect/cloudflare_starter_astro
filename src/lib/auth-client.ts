import { createAuthClient } from "better-auth/client";

export const authClient = createAuthClient({
    // Use dynamic origin detection for production deployment
    baseURL: import.meta.env.BETTER_AUTH_URL ||
        (typeof window !== "undefined" ? window.location.origin : "http://localhost:4321"),
});
