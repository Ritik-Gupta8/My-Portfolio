import parser from "@typescript-eslint/parser";

export default [
  { ignores: ["dist/**", "dist-ssr/**", ".playwright-mcp/**"] },
  {
    files: ["**/*.{js,ts,tsx,mjs}"],
    languageOptions: { parser, ecmaVersion: "latest", sourceType: "module" },
    rules: {
      "array-callback-return": "error",
      "constructor-super": "error",
      eqeqeq: "error",
      "no-async-promise-executor": "error",
      "no-constant-binary-expression": "error",
      "no-constant-condition": "error",
      "no-debugger": "error",
      "no-dupe-else-if": "error",
      "no-dupe-keys": "error",
      "no-empty": "error",
      "no-fallthrough": "error",
      "no-unreachable": "error",
      "no-unsafe-finally": "error",
      "no-unused-expressions": "error",
      "no-var": "error",
      "prefer-const": "error",
      "use-isnan": "error",
    },
  },
];
