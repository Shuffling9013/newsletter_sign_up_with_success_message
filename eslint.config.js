import { defineConfig } from "eslint/config";
import js from "@eslint/js";
import ts from "typescript-eslint";

export default defineConfig(
  {
    files: ["**/*.ts", "*.js"],
    rules: {
      "sort-imports": [
        "warn",
        {
          ignoreCase: false,
          ignoreDeclarationSort: false,
          ignoreMemberSort: false,
          memberSyntaxSortOrder: ["none", "all", "multiple", "single"],
          allowSeparatedGroups: false,
        },
      ],
    },
  },
  js.configs.recommended,
  ts.configs.strict,
  ts.configs.stylistic,
);
