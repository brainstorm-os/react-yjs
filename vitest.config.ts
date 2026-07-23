import { defineConfig } from "vitest/config";

// Tests default to the Node environment; the React-rendering `.test.tsx`
// files opt into jsdom via a `// @vitest-environment jsdom` docblock.
export default defineConfig({
	test: {
		include: ["src/**/*.test.{ts,tsx}"],
		environment: "node",
		coverage: {
			provider: "v8",
			include: ["src/**/*.{ts,tsx}"],
			exclude: ["src/**/*.test.{ts,tsx}"],
		},
	},
});
