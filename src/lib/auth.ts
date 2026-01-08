import { betterAuth } from "better-auth";
import { Kysely } from "kysely";
import { D1Dialect } from "kysely-d1";
import type { D1Database } from "@cloudflare/workers-types";

// Function factory pattern - required for Cloudflare Workers
// because D1 binding is only available at request time
export const auth = (db: D1Database, env: Env) => {
    const kyselyDb = new Kysely<any>({
        dialect: new D1Dialect({ database: db }),
    });

    return betterAuth({
        database: {
            db: kyselyDb,
            type: "sqlite",
        },
        secret: env.BETTER_AUTH_SECRET,
        baseURL: env.BETTER_AUTH_URL,
        emailAndPassword: {
            enabled: true,
        },
        socialProviders: {
            google: {
                clientId: env.GOOGLE_CLIENT_ID || "",
                clientSecret: env.GOOGLE_CLIENT_SECRET || "",
            },
        },
    });
};
