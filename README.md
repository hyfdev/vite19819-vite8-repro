# Vite #19819 on Vite 8

This repository preserves the two reproductions from [vitejs/vite#19819](https://github.com/vitejs/vite/issues/19819) and changes only the Vite version to `8.1.4`.

Each fixture builds with source maps and then checks the final generated `return` mapping with `@jridgewell/trace-mapping`.

This is a source-map-level check. It does not automate browser breakpoint or stepping behavior.

## Fixtures

- `terser`: the original [Terser reproduction](https://github.com/Andarist/vite-return-statement-sourcemaps-issue/tree/7b0140ba6f738d926213bb08dde62d12f80da714). The generated `return` must map to `src/App.tsx:8:2`.
- `default-minify-css`: the original [CSS Modules/default-minifier reproduction](https://github.com/Andarist/vite-return-statement-sourcemaps-issue/tree/2cf0ef31c70257e79621974b9a651d5a770da532). The generated `return` must map to `src/App.tsx:11:2`.

## Run

Run each fixture independently:

```sh
cd terser
vp install
vp run verify
```

```sh
cd default-minify-css
vp install
vp run verify
```

The checked environment resolved Vite `8.1.4` and Rolldown `1.1.5`.
