import type { Config } from "tailwindcss";
import baseConfig from "@acme/ui/tailwind";

export default {
  content: ["./src/**/*.tsx", "../../packages/ui/src/**/*.{ts,tsx}"],
  presets: [baseConfig],
} satisfies Config;