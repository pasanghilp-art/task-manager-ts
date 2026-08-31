# Task Manager (TypeScript)

A task management app built with React and TypeScript, letting users add, complete, delete, and filter tasks by priority.

**Live Demo:** https://task-manager-ts-tckf.onrender.com

![App Screenshot](./assets/image.png)

## Features

- Add new tasks with a priority level (high, med, low)
- Mark tasks as done or delete them
- Filter the task list by priority or completion status
- Fully typed with TypeScript — component props, state, and event handlers all use explicit types

## Tech Stack

- React
- TypeScript
- React Hooks (useState, useEffect)

## Key Implementation Detail

Every piece of shared data — the `Task` type, filter options, event handlers — is explicitly typed, including custom union types (`"low" | "med" | "high"`) to restrict values to only what's valid, and indexed access types (`Task["priority"]`) to keep related types in sync automatically.

## What I Learned

This started as a plain JavaScript project, which I converted to TypeScript to learn how static typing catches real bugs — mismatched prop types, incorrect event types, and invalid values — before the app even runs, rather than discovering them later through testing.

## Running Locally

```bash
git clone https://github.com/pasanghilp-art/task-manager-ts.git
cd task-manager-ts
npm install
npm run dev
```
