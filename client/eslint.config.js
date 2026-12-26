import js from "@eslint/js";
import globals from "globals";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";

export default [
  { ignores: ["dist"] },
  { settings: { react: { version: "detect" } } },
  js.configs.recommended,
  react.configs.flat.recommended,
  react.configs.flat["jsx-runtime"],
  reactHooks.configs["recommended-latest"],
  {
    files: ["**/*.{js,jsx}"],
    languageOptions: {
      globals: { ...globals.browser, ...globals.node },
    },
    plugins: { "react-refresh": reactRefresh },
    rules: {
      "react-refresh/only-export-components": [
        "warn",
        { allowConstantExport: true },
      ],
      "react/prop-types": "off",
      "no-unused-vars": "warn",
    },
  },
  {
    files: ["**/*.test.{js,jsx}", "**/*.legacytest.js", "jest.setup.js"],
    languageOptions: { globals: globals.jest },
    rules: { "react/display-name": "off" },
  },
  {
    files: ["cypress/**", "**/*.cy.jsx"],
    languageOptions: {
      globals: { ...globals.mocha, cy: "readonly", Cypress: "readonly" },
    },
  },
];
