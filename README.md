# Niner Dev Notes: React Blog (ITIS 3135 Project 2)

A React + Vite blog app that loads posts, authors, and comments from the
[JSONPlaceholder](https://jsonplaceholder.typicode.com/) API. Project 2 adds a
simulated login system built with `useContext`, login-only commenting, and a
landing page.

## Features

- **Landing page** (`/`): welcome message, "Explore Blog" and "Log in" buttons, and the three latest posts
- **Login with `useContext`**: `AuthContext` + `AuthProvider` share `user`, `isAuthenticated`, `login`, and `logout` across the app; the user is saved in `localStorage` so it survives a refresh
- **Login form validation**: both fields are required, usernames must be 3+ letters/numbers/underscores, and passwords must be 6+ characters (any valid input is accepted, since there is no backend)
- **Public blog**: anyone can read all posts; after logging in you return to the page you came from (or `/blog`)
- **Auth-aware navbar**: shows "Log in" or "Hi, {username}" with a "Log out" button
- **Comments for logged-in users**: the comment form uses your username; logged-out visitors see a "Log in to comment" link
- **Individual post pages** (`/post/:post_id`) with author info, a like button, and comments
- **Contact page** with a demo form
- **404 page** for unknown routes
- **Light/dark theme** toggle (ThemeContext), saved in `localStorage`
- Responsive layout for phones, tablets, and desktops

## Tech

React 19, React Router, Vite, ESLint

## Run locally

```bash
npm install
npm run dev
```
