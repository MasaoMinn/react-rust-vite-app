# React + Rust WASM First Try

This project is a first experiment combining React and Rust in the browser.

The goal is simple: keep the user interface in React, compile a small Rust function to WebAssembly, call it from the React app, and show the result on the page.

The current demo is an `A + B` calculator. React collects the two numbers and displays the answer, while Rust provides the calculation through WASM.

## Run

```sh
pnpm install
pnpm dev
```

## Build

```sh
pnpm build
```
