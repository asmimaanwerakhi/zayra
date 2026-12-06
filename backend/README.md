# Backend

## Setup

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env` and add your MongoDB and Cloudinary credentials.
3. Start MongoDB locally or provide a hosted MongoDB connection string.

## Commands

- `npm run dev` starts the API with watch mode.
- `npm run build` type-checks and compiles into `dist/`.
- `npm start` runs the compiled API.

The API health endpoint is `GET /api/health`.
