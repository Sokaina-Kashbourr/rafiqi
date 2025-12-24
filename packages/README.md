# Shared Packages

This directory contains shared packages that can be used across both backend and frontend applications.

## Structure

```
packages/
├── shared-types/      # TypeScript types shared between frontend and backend
├── shared-utils/      # Common utility functions
└── shared-config/     # Shared configuration
```

## Usage

### Creating a Shared Package

1. Create a new directory: `packages/your-package-name/`
2. Add a `package.json` with proper name and version
3. Export your code from `index.ts` or `index.js`
4. Reference it in your apps using workspace protocol

### Example: Shared Types Package

```json
{
  "name": "@rafiq-platform/shared-types",
  "version": "1.0.0",
  "main": "index.ts",
  "types": "index.ts"
}
```

Then in your frontend `package.json`:
```json
{
  "dependencies": {
    "@rafiq-platform/shared-types": "workspace:*"
  }
}
```

