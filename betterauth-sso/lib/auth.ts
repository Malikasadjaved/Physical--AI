import { betterAuth } from "better-auth";

import { sql } from "@vercel/postgres";



export const auth = betterAuth({

  database: {

    provider: "postgres",

    sql: async (query: string, params?: any[]) => {

      const result = await sql.query(query, params);

      return result.rows;

    },

  },

  emailAndPassword: {

    enabled: true,

    requireEmailVerification: false,

  },

  session: {

    expiresIn: 60 * 60 * 24 * 7, // 7 days

    updateAge: 60 * 60 * 24, // 1 day

  },

});