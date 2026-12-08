import type { PrismTheme } from "prism-react-renderer";

// Code-block themes using Visual Studio's default Dark and Light editor colours
// for C++. Used by `themeConfig.prism` in docusaurus.config.ts.
//
// Prism splits code into tokens by pattern, without understanding it, so only
// what it can recognise gets a colour: keywords, comments, strings, numbers,
// function calls, preprocessor lines and type names right after `struct`,
// `class` or `typename`. Other identifiers (variables, most user types) keep
// the plain text colour.

export const visualStudioDark: PrismTheme = {
  plain: { color: "#DCDCDC", backgroundColor: "#1E1E1E" },
  styles: [
    { types: ["comment", "prolog", "doctype", "cdata"], style: { color: "#57A64A" } },
    { types: ["keyword", "boolean", "builtin"], style: { color: "#569CD6" } },
    { types: ["string", "char", "attr-value"], style: { color: "#D69D85" } },
    { types: ["number"], style: { color: "#B5CEA8" } },
    { types: ["function"], style: { color: "#DCDCAA" } },
    { types: ["class-name"], style: { color: "#4EC9B0" } },
    { types: ["operator", "punctuation"], style: { color: "#B4B4B4" } },
    // Preprocessor lines (#include, #define ...) and the macro being defined.
    { types: ["macro", "directive-hash"], style: { color: "#9B9B9B" } },
    { types: ["macro-name", "constant"], style: { color: "#BEB7FF" } },
  ],
};

export const visualStudioLight: PrismTheme = {
  plain: { color: "#000000", backgroundColor: "#FFFFFF" },
  styles: [
    { types: ["comment", "prolog", "doctype", "cdata"], style: { color: "#008000" } },
    { types: ["keyword", "boolean", "builtin"], style: { color: "#0000FF" } },
    { types: ["string", "char", "attr-value"], style: { color: "#A31515" } },
    { types: ["number"], style: { color: "#000000" } },
    { types: ["function"], style: { color: "#74531F" } },
    { types: ["class-name"], style: { color: "#2B91AF" } },
    { types: ["operator", "punctuation"], style: { color: "#000000" } },
    // Preprocessor lines (#include, #define ...) and the macro being defined.
    { types: ["macro", "directive-hash"], style: { color: "#808080" } },
    { types: ["macro-name", "constant"], style: { color: "#8A1BFF" } },
  ],
};
