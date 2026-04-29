# Elasticsearch Articles Management

> 🌐 Language / Ngôn ngữ: **English** | [Tiếng Việt](README.vi.md)

Frontend admin panel for managing articles, authors, categories, and comments through the Elasticsearch Articles API. The application is built with Vue 2, BootstrapVue, Vuex, and Vue Router, and provides a browser-based management interface for the article search ecosystem.

---

## Overview

This project is the management UI for the articles platform. It connects to the backend API and lets users:

- browse and search article-related data
- create and edit articles
- manage authors and categories
- review and edit comments
- configure the backend API endpoint from the UI

Although the project includes a mock infrastructure under `src/@fake-db`, it is currently configured to pass requests through to a real backend service.

---

## Features

- Article management with list, create, edit, and detail views
- Author management with list, create, edit, and detail views
- Category management with list, create, edit, and detail views
- Comment management with list, edit, and detail views
- Pagination, sorting, and keyword search in data tables
- Relationship-aware article forms with category selection and author/category context
- Endpoint configuration screen for switching the target backend API
- Toast notifications, form validation, and responsive admin layout
- Horizontal navigation layout with reusable UI components

---

## Tech Stack

| Area | Technology |
|---|---|
| Framework | Vue 2.7 |
| State Management | Vuex 3 |
| Routing | Vue Router 3 |
| UI Library | BootstrapVue |
| Styling | SCSS, Bootstrap 4 |
| HTTP Client | Axios |
| Forms & Validation | VeeValidate, Vue Composition API |
| Tables & Lists | BootstrapVue tables, Vue Select |
| Date Input | vue-flatpickr-component |
| Notifications | Vue Toastification, SweetAlert2 |
| Build Tooling | Vue CLI 5, Babel, ESLint |

---

## Architecture

The application follows a standard Vue SPA structure:

```text
Views
	-> reusable UI components
	-> Vuex store actions
	-> Axios requests
	-> Elasticsearch Articles API
```

Main layers:

- `src/router`: application routes and page-level navigation
- `src/store`: Vuex modules for articles, authors, categories, comments, and app settings
- `src/views`: page views for CRUD workflows and detail screens
- `src/layouts`: full, horizontal, and vertical layout shells
- `src/libs`: Axios setup and UI plugin registration
- `src/@core`: shared design system utilities, layout helpers, filters, and validation helpers
- `src/@fake-db`: mock adapter setup, currently configured as pass-through

---

## Main Modules

### Articles

- Article list with pagination and search
- Create new articles
- Edit existing articles
- View article details
- Display article comments
- Assign categories during editing

### Authors

- Author list with pagination and search
- Create authors from a sidebar form
- Edit and view author profiles
- Navigate from author pages to related articles

### Categories

- Category list with pagination and search
- Create categories from a sidebar form
- Edit and view category details
- Navigate from category pages to related articles

### Comments

- Comment list with pagination and search
- View comment details
- Edit existing comments
- Navigate from comments back to their related articles

### Settings

- Update the backend API endpoint used by the application
- Useful when switching between local, Codespaces, staging, or production APIs

---

## Backend Integration

This UI is designed to work with the Articles API project.

The store modules call endpoints such as:

- `/api/articles`
- `/api/authors`
- `/api/categories`
- `/api/comments`

The endpoint base URL is stored in the Vuex `app` module and can be changed from the Settings page inside the app.

By default, the project contains a preconfigured endpoint in `src/store/app/index.js`. If you are running the backend locally, update the endpoint to something like:

```text
http://localhost:8080
```

or use the in-app Settings page to point the UI to your running backend.

---

## Mock Layer

The project includes a mock adapter setup in `src/@fake-db`.

Current behavior:

- the mock adapter is initialized
- requests are passed through to the network
- local mock data files are present, but not actively intercepting the API calls

This means the application behaves as a real API client by default.

---

## Getting Started

### Prerequisites

- Node.js 18+ recommended
- npm
- A running instance of the Elasticsearch Articles API backend

### Install dependencies

```bash
npm install
```

### Start development server

```bash
npm run serve
```

The app will start with the Vue CLI dev server.

### Build for production

```bash
npm run build
```

### Lint the project

```bash
npm run lint
```

---

## Available Scripts

| Script | Description |
|---|---|
| `npm run serve` | Start the development server |
| `npm run build` | Build the app for production |
| `npm run lint` | Run ESLint |

---

## Routing Overview

The application defines routes for the following areas:

- `/` - home page
- `/settings` - backend endpoint settings
- `/articles/list` - article list
- `/articles/new` - create article
- `/articles/edit/:id` - edit article
- `/articles/view/:id` - article details
- `/categories/list` - category list
- `/categories/edit/:id` - edit category
- `/categories/view/:id` - category details
- `/authors/list` - author list
- `/authors/edit/:id` - edit author
- `/authors/view/:id` - author details
- `/comments/list` - comment list
- `/comments/edit/:id` - edit comment
- `/comments/view/:id` - comment details

Unknown routes are redirected to the custom 404 page.

---

## State Management

Vuex modules are split by domain:

- `app`: global UI state, confirm messages, current endpoint, responsive breakpoints
- `app-config`: layout and theme configuration
- `articles`: article fetch/create/update actions
- `authors`: author fetch/create/update actions
- `categories`: category fetch/create/update actions
- `comments`: comment fetch/create/update actions
- `vertical-menu`: navigation state

Each data module wraps Axios calls to the backend API and exposes loading state for tables and forms.

---

## Project Structure

```text
Elasticsearch-Articles-Management-VueJs/
├── public/                    # Static HTML shell and loader assets
├── src/
│   ├── @core/                 # Shared UI system, helpers, filters, layout utilities
│   ├── @fake-db/              # Axios mock adapter setup and sample data
│   ├── assets/                # Images and SCSS assets
│   ├── layouts/               # App layout shells and navbar components
│   ├── libs/                  # Axios and plugin setup
│   ├── navigation/            # Horizontal and vertical navigation definitions
│   ├── router/                # Vue Router configuration
│   ├── store/                 # Vuex modules
│   ├── views/                 # Feature pages and CRUD screens
│   ├── App.vue                # Root component
│   └── main.js                # App bootstrap
├── themeConfig.js             # Theme and layout configuration
├── vue.config.js              # Vue CLI and webpack configuration
└── package.json               # Scripts and dependencies
```

---

## UI Notes

- The app uses a responsive admin layout with BootstrapVue components.
- Most list pages support search, pagination, and row actions.
- Forms use validation helpers and toast notifications for feedback.
- The home page still contains template starter content, while the resource management sections are the main functional parts of the application.

---

## Related Project

This frontend is intended to work with the companion backend project:

- Elasticsearch Articles API - Node.js

Together, the two projects provide a complete article management and search workflow.

---

## License

This repository does not currently expose an explicit license in the project README. Add one if you plan to distribute or reuse the code publicly.
