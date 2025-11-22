import * as z from "zod";

const Schema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  VITE_API_BASE: z.string().optional(),
  VITE_API_KEY: z.string().optional(),
});

const parseEnv = {
  NODE_ENV: import.meta.env.MODE,
  VITE_API_BASE: import.meta.env.VITE_API_BASE,
  VITE_API_KEY: import.meta.env.VITE_API_KEY,
}

const parsed = Schema.parse(parseEnv);


export const ENV = parsed;

console.log("api base url:", ENV.VITE_API_BASE);

