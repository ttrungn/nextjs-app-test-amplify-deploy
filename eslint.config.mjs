import { defineConfig, globalIgnores } from 'eslint/config';

import js from '@eslint/js';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

import importPlugin from 'eslint-plugin-import';
import reactPlugin from 'eslint-plugin-react';
import reactHooksPlugin from 'eslint-plugin-react-hooks';
import prettierPlugin from 'eslint-plugin-prettier';
import testingLibraryPlugin from 'eslint-plugin-testing-library';
import jestDomPlugin from 'eslint-plugin-jest-dom';
import vitestPlugin from 'eslint-plugin-vitest';
import checkFilePlugin from 'eslint-plugin-check-file';

export default defineConfig([
  // ============================================================================
  // Base config (equivalent to root + env + eslint:recommended)
  // ============================================================================
  js.configs.recommended,

  ...nextVitals,
  ...nextTs,

  // ============================================================================
  // Global ignores
  // ============================================================================
  globalIgnores([
    'node_modules/*',
    'public/mockServiceWorker.js',
    'generators/*',
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
  ]),

  // ============================================================================
  // TypeScript / React files (main override)
  // ============================================================================
  {
    files: ['**/*.ts', '**/*.tsx'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      parserOptions: {
        ecmaFeatures: { jsx: true },
      },
    },
    settings: {
      react: { version: 'detect' },
      'import/resolver': {
        typescript: {},
      },
    },
    plugins: {
      import: importPlugin,
      react: reactPlugin,
      'react-hooks': reactHooksPlugin,
      prettier: prettierPlugin,
      'testing-library': testingLibraryPlugin,
      'jest-dom': jestDomPlugin,
      vitest: vitestPlugin,
    },
    rules: {
      // Next.js
      '@next/next/no-img-element': 'off',

      // Architecture boundaries
      'import/no-restricted-paths': [
        'error',
        {
          zones: [
            { target: './src/features', from: './src/app' },

            {
              target: [
                './src/components',
                './src/hooks',
                './src/lib',
                './src/types',
                './src/utils',
              ],
              from: ['./src/features', './src/app'],
            },
          ],
        },
      ],

      'import/no-cycle': 'error',
      'linebreak-style': ['error', 'unix'],

      // React
      'react/prop-types': 'off',
      'react/react-in-jsx-scope': 'off',

      // Imports
      'import/order': [
        'error',
        {
          groups: [
            'builtin',
            'external',
            'internal',
            'parent',
            'sibling',
            'index',
            'object',
          ],
          'newlines-between': 'always',
          alphabetize: { order: 'asc', caseInsensitive: true },
        },
      ],
      'import/default': 'off',
      'import/no-named-as-default-member': 'off',
      'import/no-named-as-default': 'off',

      // TypeScript (match original)
      '@typescript-eslint/no-unused-vars': 'error',
      '@typescript-eslint/explicit-function-return-type': 'off',
      '@typescript-eslint/explicit-module-boundary-types': 'off',
      '@typescript-eslint/no-empty-function': 'off',
      '@typescript-eslint/no-explicit-any': 'off',

      // JSX a11y
      'jsx-a11y/anchor-is-valid': 'off',

      // Prettier
      'prettier/prettier': ['error', {}, { usePrettierrc: true }],
    },
  },

  // ============================================================================
  // File & folder naming conventions
  // ============================================================================
  {
    files: ['src/**/*'],
    plugins: {
      'check-file': checkFilePlugin,
    },
    rules: {
      'check-file/filename-naming-convention': [
        'error',
        {
          '**/*.{ts,tsx}': 'KEBAB_CASE',
        },
        {
          ignoreMiddleExtensions: true,
        },
      ],
      'check-file/folder-naming-convention': [
        'error',
        {
          '!(src/app)/**/*': 'KEBAB_CASE',
          '!(**/__tests__)/**/*': 'KEBAB_CASE',
        },
      ],
    },
  },
]);
