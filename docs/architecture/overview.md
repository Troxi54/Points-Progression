# Architecture Overview

## Project Structure

### `/benchmarks`

Contains all benchmarks. To run them, use `npm run bench`.

### `/scripts`

Contains scripts that are executed manually outside the game. To run a script, use `npx tsx path/to/script`.

### `/public`

Contains general static assets that are not used directly in components.

Examples include `favicon.ico` and `og-image.png`.

### `/licenses`

Contains licenses for external assets.

### `/.github`

Contains GitHub-related files and configuration, such as workflows and actions.

### `/src`

Contains the game's source code.

## Source Code Organization

The `/src` directory is divided into four main directories:

### `/src/main`

Contains the application entry point and other general application-level code.

### `/src/core`

Contains general-purpose code that is not tied to any specific game feature and can be used throughout the project.

Examples include `types`, `utils`, and `format`.

### `/src/ui`

Contains code responsible for the user interface, including `components`, `styles`, and `assets`.

### `/src/game`

Contains the implementation of the game's logic.

Examples include `upgrades`, `player`, and `gameLoop`.

## Architecture

The codebase follows a functional approach. Files export functions that can be used by different parts of the project. Most static data, such as names, descriptions, and values, is defined in configuration files. Formulas are an exception.
