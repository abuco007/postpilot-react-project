# PostPilot - Social Media Content Planner

PostPilot is a React Vite university final project for planning social media content. It lets users create, view, edit, delete, filter, and save planned posts directly in the browser.

## Features

- Dashboard with total posts, workflow statistics, upcoming posts, and platform counts
- Planner page with full CRUD for social media posts
- Form inputs for title, platform, content type, publish date, publish time, caption, and status
- Filters for platform and status
- Caption inspiration from the DummyJSON random quotes API
- Loading and error states for the API request
- LocalStorage persistence so posts stay after refreshing the page
- React Router navigation between Dashboard, Planner, and About pages
- Responsive plain CSS layout

## Technologies Used

- React
- Vite
- React Router
- JavaScript
- Plain CSS
- LocalStorage
- Fetch API

## Project Structure

```txt
src/
  components/
    Navbar.jsx
    PostForm.jsx
    PostList.jsx
    PostCard.jsx
    CaptionInspiration.jsx
    EmptyState.jsx
  pages/
    Dashboard.jsx
    Planner.jsx
    About.jsx
  hooks/
    useLocalStorage.js
  services/
    captionApi.js
  data/
    platformOptions.js
  App.jsx
  main.jsx
  App.css
  index.css
```

## How It Works

- `App.jsx` stores the main posts array and contains the create, update, and delete functions.
- `useLocalStorage.js` keeps the posts saved in LocalStorage whenever the posts array changes.
- `Planner.jsx` manages the form state, edit mode, and platform/status filters.
- `PostForm.jsx` displays the controlled form inputs.
- `PostList.jsx` and `PostCard.jsx` display the saved posts.
- `CaptionInspiration.jsx` uses `fetch` to load a random caption idea from the API.
- `React Router` connects the Dashboard, Planner, and About pages.

## Setup Steps

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open the local URL shown in the terminal.

## Requirement Checklist

- React project: Vite React app
- At least 5 React components: Navbar, PostForm, PostList, PostCard, CaptionInspiration, EmptyState
- useState: Used for form data, edit mode, filters, and API state
- useEffect: Used for LocalStorage saving and initial API loading
- Form for data input: PostForm
- Data listing: PostList and PostCard
- Basic CRUD: Create, read, update, and delete posts
- React Router navigation: Dashboard, Planner, and About routes
- LocalStorage persistence: Posts stay saved after refresh
- Simple API integration: DummyJSON random quotes endpoint
- Clean UI: Responsive dashboard-style layout with plain CSS
- Clean project structure: Separate components, pages, hooks, services, and data folders
- README file: Project setup, features, structure, and requirements

## API Used

Caption inspiration is loaded from:

```txt
https://dummyjson.com/quotes/random
```

The returned quote is used as a caption idea that can be added to the post form.
