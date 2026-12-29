export interface SyntaxProblem { line: number; level: "error"|"warning"; why: string; fix: string }
export interface SyntaxSetting { key: string; value: string; line: number }
export interface SyntaxNode { name: string; kind: string; line: number; settings: SyntaxSetting[]; body: { text: string; line: number }[]; nodes: SyntaxNode[] }
export interface Box { look: string; fill: string; ink: string; line: string; width: number; style: string; corner: number }
export interface Theme
{
    display: string,
    colors: Record<string,string>,
    fonts: Record<string,{ family: string, files: { file: string, style: string }[] }>,
    shape: Record<string,string>,
    look: Record<string,Box>,
    headingStyle: "regular"|"bold"|"capitals",
    problems: SyntaxProblem[],
    written: string[],
}
export interface ThemeSource { texts: readonly string[]; folders: readonly string[]; files: readonly string[] }

export function parse(text:string, schema?:unknown): { tree: SyntaxNode, problems: SyntaxProblem[] };
export function jsonSchema(schema:unknown): Record<string,unknown>;
export function part(holds:string, keys?:Record<string,unknown>, more?:Record<string,unknown>): unknown;
export function schema(tool:string, extensions:string, head:Record<string,unknown>, parts:Record<string,unknown>): unknown;
export function resolveTheme(texts:string[], options?:{ look?: unknown, display?: string, folders?: string[] }): Theme;
export function toCss(theme:Theme, url:(path:string) => string): string;
export function declarations(theme:Theme, url:(path:string) => string): unknown;
export function lines(declarations:unknown): string;
export function readTheme(value:string, read:(path:string) => Promise<string|null>, root?:string): Promise<ThemeSource|null>;
export const NEUTRAL_FONT: string;
export const STAMP: string;
