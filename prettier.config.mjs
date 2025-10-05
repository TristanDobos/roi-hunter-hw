/** @type {import("prettier").Config} */
const config = {
    // Core style
    semi: true,
    singleQuote: true,
    trailingComma: 'all',
    bracketSpacing: true,
    bracketSameLine: false,
    arrowParens: 'always',
    printWidth: 100,
    tabWidth: 2,
    useTabs: false,
    endOfLine: 'lf',
    quoteProps: 'as-needed',
    proseWrap: 'preserve',
    singleAttributePerLine: true,
    htmlWhitespaceSensitivity: 'css',

    // Plugins (optional but nice)
    // - tailwind: sorts class names
    // - organize-imports: sorts & dedupes TS/JS imports (non-Prettier behavior, but very handy)
    plugins: [
        'prettier-plugin-tailwindcss',
        'prettier-plugin-organize-imports',
    ],

    // File-type tweaks
    overrides: [
        {
            files: ['*.ts', '*.tsx'],
            options: {
                parser: 'typescript',
            },
        },
        {
            files: ['*.js', '*.cjs', '*.mjs'],
            options: {
                parser: 'babel',
            },
        },
        {
            files: ['*.json', '*.jsonc'],
            options: {
                parser: 'json',
            },
        },
        {
            files: ['*.yml', '*.yaml'],
            options: {
                singleQuote: false,
                // YAML prefers double quotes when needed
            },
        },
        {
            files: ['*.md'],
            options: {
                proseWrap: 'always',
            },
        },
    ],
};

export default config;
