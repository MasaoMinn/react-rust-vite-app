# Agent Guide

## Project Shape

This is a small React + Rust WebAssembly experiment. The frontend is a Vite React app, and Rust is used for browser-side compute through a generated WASM package.

Key areas:

- `src/`: React application code and styles.
- `wasm-add/`: Rust crate compiled to WebAssembly.
- `src/wasm/add/`: generated wasm-pack output consumed by the React app.
- `dist/`: production build output.

## Architecture Rules

- Treat `src/wasm/add/` as generated code. Do not hand-edit files there.
- When Rust exports change, regenerate WASM with `pnpm wasm`.
- Keep React responsible for UI state and rendering.
- Keep Rust responsible for compute logic that is meant to demonstrate or use WASM.
- Browser calls into Rust must wait for the WASM package initializer to complete.
- Preserve the simple demo scope unless the user asks for a broader app.

## Tooling Rules

- Use `pnpm` for Node commands.
- Use `wasm-pack` for Rust-to-WASM packaging.
- `pnpm dev` runs the WASM build first through `predev`.
- `pnpm build` must remain the full verification path for production output.
- `pnpm lint` should stay clean.

## Verification

Before handing off changes that touch app code, Rust code, WASM generation, or build config, run:

```sh
pnpm lint
pnpm build
```

If only documentation changes are made, a build is optional, but lint/build results should be refreshed when the docs describe current commands or architecture.
