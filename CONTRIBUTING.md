# Contributing to Rafiq Platform

Thank you for your interest in contributing to Rafiq Platform! This document provides guidelines and instructions for contributing.

## Development Setup

1. Fork and clone the repository
2. Install dependencies: `npm run install:all`
3. Copy environment files:
   - `apps/backend/.env.example` → `apps/backend/.env`
   - `apps/frontend/.env.example` → `apps/frontend/.env`
4. Setup database and run migrations
5. Start development: `npm run dev`

## Code Style

### Backend (Laravel)
- Follow PSR-12 coding standards
- Use Laravel Pint for code formatting: `npm run lint:backend`
- Write meaningful commit messages

### Frontend (React)
- Follow ESLint rules
- Use Prettier for formatting
- Write meaningful commit messages

## Branch Naming

- `feature/description` - New features
- `fix/description` - Bug fixes
- `docs/description` - Documentation updates
- `refactor/description` - Code refactoring

## Commit Messages

Use clear, descriptive commit messages:
- `feat: add quiz generation feature`
- `fix: resolve CORS issue with frontend`
- `docs: update API documentation`

## Pull Request Process

1. Update documentation if needed
2. Ensure all tests pass
3. Update CHANGELOG.md if applicable
4. Request review from maintainers

## Questions?

Open an issue for any questions or concerns.

