# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.
You can also try [the experimental native React Compiler support in plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md#rust-react-compiler) by using `compiler: true` in the plugin options instead of using the Babel plugin.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## AjoBasket source structure

- `src/routes/` defines the application route tree and page loaders.
- `src/pages/` contains route-level screens; authentication screens live in `src/pages/auth/`.
- `src/components/` contains shared UI, including reusable authentication layout and form elements.
- `src/hooks/` contains reusable React state and lifecycle logic for authentication actions and the current user.
- `src/services/` owns communication with the Django allauth and account APIs.
- `src/data/` contains static marketing content and route loader data.

Set `VITE_API_BASE_URL` to the Django backend origin when it is not available at
`http://localhost:8000`.
