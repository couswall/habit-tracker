import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import prettier from 'eslint-config-prettier/flat';
import {defineConfig, globalIgnores} from 'eslint/config';
import simpleImportSort from 'eslint-plugin-simple-import-sort';
import unusedImports from 'eslint-plugin-unused-imports';

const hooksDiagnostics = Object.fromEntries(
  nextVitals.flatMap(({rules}) =>
    Object.keys(rules ?? {})
      .filter((rule) => rule.startsWith('react-hooks/'))
      .map((rule) => [rule, 'warn'])
  )
);

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores(['.codex/**', '.agents/**', 'playwright-report/**', 'test-results/**']),
  {
    files: ['**/*.{ts,tsx}'],
    plugins: {'simple-import-sort': simpleImportSort, 'unused-imports': unusedImports},
    languageOptions: {
      parserOptions: {projectService: true, tsconfigRootDir: import.meta.dirname},
    },
    settings: {
      'import/resolver': {typescript: {project: 'tsconfig.json'}, node: true},
    },
    rules: {
      ...hooksDiagnostics,
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'error',
      'jsx-a11y/alt-text': 'error',
      'jsx-a11y/label-has-associated-control': 'error',
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              regex: '^\\.\\.?/(?!.*\\.(?:css|scss|sass|less|svg|png|jpe?g|webp|gif|avif|ico)$)',
              message: 'Use the @/ alias for project modules.',
            },
          ],
        },
      ],
      'simple-import-sort/imports': [
        'error',
        {
          groups: [
            ['^(?:react|react-dom|next)(?:/|$|\\u0000)'],
            ['^[^.\\u0000]'],
            ['^@/'],
            [
              '^(?!\\u0000).*\\.(?:css|scss|sass|less|svg|png|jpe?g|webp|gif|avif|ico)(?:\\u0000)?$',
            ],
            ['^\\u0000'],
          ],
        },
      ],
      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': 'off',
      'unused-imports/no-unused-imports': 'error',
      'unused-imports/no-unused-vars': ['error', {args: 'all', argsIgnorePattern: '^_'}],
      '@typescript-eslint/consistent-type-imports': ['error', {fixStyle: 'inline-type-imports'}],
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-unsafe-type-assertion': 'error',
      '@typescript-eslint/no-unnecessary-type-assertion': 'error',
      '@typescript-eslint/no-non-null-assertion': 'error',
      '@typescript-eslint/no-floating-promises': ['error', {ignoreVoid: false}],
      'import/no-cycle': 'warn',
      'import/no-restricted-paths': [
        'error',
        {
          basePath: import.meta.dirname,
          zones: [
            {
              target: ['./features/*/domain/**', './features/*/application/**'],
              from: ['./features/*/presentation/**', './features/*/infrastructure/**'],
              message: 'Depend on domain contracts and supply concrete adapters at composition.',
            },
          ],
        },
      ],
    },
  },
  {
    files: [
      'app/**/*.{ts,tsx}',
      'components/**/*.{ts,tsx}',
      'features/**/*.{ts,tsx}',
      'shared/**/*.{ts,tsx}',
      'store/**/*.{ts,tsx}',
      'proxy.ts',
    ],
    rules: {
      'max-lines': ['warn', {max: 200, skipBlankLines: true, skipComments: true}],
      complexity: ['warn', 15],
    },
  },
  prettier,
]);
