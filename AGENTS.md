# AGENTS.md

Future agents working in this project should follow these rules:

- shadcn/ui is the base primitive layer.
- App code should not directly treat raw shadcn components as the final UI throughout the app.
- Always build and use app-level wrapper components on top of shadcn for reusable UI.
- For buttons, use `DefaultButton` instead of creating local button implementations.
- If a new reusable UI pattern is needed, first create or extend a primitive or wrapper in `components/ui`.
- Avoid raw HTML buttons, inputs, and cards in feature sections when a shared wrapper should exist.
- Prefer extending existing wrappers over creating new parallel UI components.
- Keep styling centralized and reusable through tokens and shared wrappers.
