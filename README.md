# Waymate UI

Shared UI component library for the Waymate application.

This repository contains reusable React components, Storybook setup for isolated development, and a build configuration for packaging the library.

---

## 🚀 Tech Stack

- React 19
- TypeScript
- Vite (library mode)
- Storybook

---

## 📦 Project Structure

```
src/
├─ components/
│  └─ Button/
│     ├─ Button.tsx
│     ├─ Button.stories.tsx
│     └─ index.ts
├─ index.ts
```

- `components/` – reusable UI components
- `*.stories.tsx` – Storybook stories for development and testing
- `src/index.ts` – entry point for library exports

---

## 🛠️ Getting Started

### Install dependencies

```bash
bun install
```

### Run development server

```bash
bun run dev
```

### Run Storybook

```bash
bun run storybook
```

### Build the library

```bash
bun run build
```

---

## 📚 Storybook

Storybook is used for developing and previewing components in isolation.

After running:

```bash
bun run storybook
```

open:

```
http://localhost:6006
```

---

## 📦 Build Output

The library is built using Vite in library mode.

Output directory:

```
dist/
```

This contains the bundled components ready for consumption in other projects.

---

## 🔗 Usage in Waymate (Local Development)

To use this library in the main Waymate project during development:

### 1. Link the package

In this repository:

```bash
bun link
```

In the main Waymate project:

```bash
bun link waymate-ui
```

### 2. Import components

```tsx
import { Button } from "waymate-ui";
```

---

## 🧠 Notes

- React is defined as a peer dependency to avoid duplication in consuming applications.
- This repository is independent from the main Waymate Turborepo.
- The setup is prepared for future publishing (e.g. GitLab Package Registry).

---

## 📌 Status

Initial setup complete:

- ✅ Standalone repository
- ✅ React + TypeScript
- ✅ Storybook configured
- ✅ Basic component structure
- ✅ Library build setup

---

## 👩‍💻 Author

Waymate Team
