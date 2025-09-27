# VinoLog - Grape Variety Catalog

Welcome to VinoLog! This is a web application for wine enthusiasts to discover, track, and share information about different grape varieties. It's built as a complete, full-stack application using React for the frontend and Manifest for the entire backend.

## ✨ Features

- **User Authentication**: Secure sign-up and login for users.
- **Grape Variety CRUD**: Create, read, update, and delete grape variety entries.
- **Image Uploads**: Add a photo to each grape variety, handled by Manifest's built-in file storage.
- **Ownership Policies**: Users can only edit or delete the varieties they have personally added.
- **Dynamic Frontend**: A responsive and interactive UI built with React and Tailwind CSS.
- **Auto-Generated Admin Panel**: A complete admin interface provided by Manifest for managing all data, users, and files.

## 🛠️ Tech Stack

- **Backend**: [Manifest](https://www.mnfst.com/) (handles database, API, auth, file storage, and business logic).
- **Frontend**: [React](https://reactjs.org/) (via Vite).
- **Styling**: [Tailwind CSS](https://tailwindcss.com/).
- **SDK**: [@mnfst/sdk](https://www.npmjs.com/package/@mnfst/sdk) for frontend-backend communication.

## 🚀 Getting Started

Follow the setup guide to get your local development environment running.

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Running the Application

1.  **Install Dependencies**: `npm install`
2.  **Start the Frontend**: `npm run dev`

This will start the React development server, typically on `http://localhost:5173`.

### Default Demo Credentials

- **Email**: `enthusiast@vinolog.app`
- **Password**: `password`

### Admin Panel

The Manifest backend automatically provides a powerful admin panel. You can access it at the backend URL + `/admin`.

- **Admin URL**: [Your Backend URL]/admin
- **Admin Email**: `admin@manifest.build`
- **Admin Password**: `admin`
