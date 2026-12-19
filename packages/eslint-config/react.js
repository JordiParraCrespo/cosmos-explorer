import hooksPlugin from 'eslint-plugin-react-hooks';
import globals from 'globals';
import { base } from './base.js';

/** @type {import('eslint').Linter.Config[]} */
export const react = [
  ...base,
  {
    files: ['**/*.tsx', '**/*.ts'],
    languageOptions: {
      globals: {
        ...globals.browser,
      },
    },
    plugins: {
      'react-hooks': hooksPlugin,
    },
    rules: {
      ...hooksPlugin.configs.recommended.rules,
      // React Compiler rules new in eslint-plugin-react-hooks 7. Existing code
      // (mount flags, ticking clocks, useFetch's loading reset) trips them, and
      // fixing it changes hook timing, so they warn until it is migrated.
      'react-hooks/set-state-in-effect': 'warn',
      'react-hooks/refs': 'warn',
      'react-hooks/purity': 'warn',
    },
  },
];
