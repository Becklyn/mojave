/**
 * Minimal type declarations for query-string v10.
 *
 * query-string >= 8 ships typings that need TypeScript >= 4.5 (`export {type X}`),
 * which our TypeScript 3.9 can't parse. tests-tsconfig.json maps "query-string"
 * here via `paths`; the emitted JS still imports the real package.
 * Remove this file and the `paths` entry once TypeScript is upgraded.
 */
export interface ParseOptions
{
    decode?: boolean;
    arrayFormat?: "bracket" | "index" | "comma" | "separator" | "bracket-separator" | "colon-list-separator" | "none";
    arrayFormatSeparator?: string;
    sort?: ((itemLeft: string, itemRight: string) => number) | false;
    parseNumbers?: boolean;
    parseBooleans?: boolean;
    parseFragmentIdentifier?: boolean;
}

export interface StringifyOptions
{
    strict?: boolean;
    encode?: boolean;
    arrayFormat?: "bracket" | "index" | "comma" | "separator" | "bracket-separator" | "colon-list-separator" | "none";
    arrayFormatSeparator?: string;
    sort?: ((itemLeft: string, itemRight: string) => number) | false;
    skipNull?: boolean;
    skipEmptyString?: boolean;
}

export type ParsedQuery<T = string> = Record<string, T | null | Array<T | null>>;

export function parse (query: string, options?: ParseOptions) : ParsedQuery<string | number | boolean>;
export function stringify (object: Record<string, any>, options?: StringifyOptions) : string;

declare const queryString: {
    parse: typeof parse;
    stringify: typeof stringify;
};

export default queryString;
