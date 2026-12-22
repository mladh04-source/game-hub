# Game Hub

A responsive video game discovery application built with React and TypeScript. Game Hub uses the RAWG Video Games API to display game artwork, supported platforms and Metacritic scores in a dynamic, card-based interface.

## Screenshots

### Light mode

![Game Hub light mode](screenshots/light-mode.webp)

### Dark mode

![Game Hub dark mode](screenshots/dark-mode.webp)

### Platform selection

![Platform selection menu](screenshots/platform-selector.webp)

### Loading state

![Skeleton loading cards](screenshots/loading.webp)

## Features

- Dynamic game data from the RAWG REST API
- Genre selection and platform filter controls
- Responsive game grid with reusable game cards
- Light and dark mode toggle
- Platform icons and color-coded Metacritic scores
- Skeleton loading placeholders
- Cropped game artwork using RAWG image URLs
- Custom React hooks for reusable data-fetching logic

## Tech Stack

| Technology  | Purpose                                 |
| ----------- | --------------------------------------- |
| React       | Component-based UI and state management |
| TypeScript  | Typed components, props and API data    |
| Chakra UI   | UI components and responsive layouts    |
| Axios       | HTTP requests                           |
| RAWG API    | Video game data and artwork             |
| Vite        | Development server and build tooling    |
| React Icons | Platform icons                          |
| CSS         | Styling                                 |

## Project Structure

```text
src/
├── assets/       # Logo and static assets
├── components/   # Game cards, grid, filters and navigation
├── hooks/        # useData, useGames, useGenres, usePlatforms
├── services/     # Axios client and image URL helper
├── App.tsx       # Layout and filter state
├── index.css     # Global styles
└── main.tsx      # Application entry point
```

## Getting Started

Requirements: Node.js, npm and a [RAWG API key](https://rawg.io/apidocs).

1. Clone or download the repository and open its root directory.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Before running or publishing the project, replace the hardcoded API key in `src/services/api-client.ts` with `import.meta.env.VITE_RAWG_API_KEY` as the value of `params.key`. Create a `.env.local` file in the project root:

   ```env
   VITE_RAWG_API_KEY=your_api_key_here
   ```

   Keep `.env.local` out of version control. Vite environment variables prefixed with `VITE_` are visible in the browser bundle; a backend proxy is needed if the key must remain secret.

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL printed by Vite.

To create a production build, run `npm run build`.

## What I Practiced

- Building reusable React components and managing shared state with `useState`
- Fetching asynchronous data using Axios and `useEffect`
- Creating generic custom hooks with TypeScript
- Passing typed props and handling user interactions
- Designing responsive layouts and loading states with Chakra UI
- Separating API communication, data logic and presentation

## Potential Improvements

- Verify platform filtering against the API's parent-platform IDs
- Improve request cancellation and error handling
- Add game search, sorting and pagination
- Handle missing artwork and ratings gracefully
- Add mobile-friendly genre selection

## Data Source

Game data and artwork are provided by [RAWG](https://rawg.io/). Game artwork and trademarks belong to their respective owners.
