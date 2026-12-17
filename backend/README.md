# Backend API

This folder contains the Express API, separate from the Vite frontend.

## Run locally

```sh
npm install
npm run dev
```

The API listens on port `3000` by default. Set `PORT` to use another port.
The browser origin allowed by CORS defaults to `http://localhost:5173`; set
`CLIENT_ORIGIN` to change it.

The backend connects to MongoDB before it starts listening. Copy
`backend/.env.example` to `backend/.env`, set `MONGODB_URI`, and set
`MONGODB_DB_NAME` if you do not want to use the default database name `gaon`.

Image uploads are stored permanently in Cloudinary. Set
`CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, and
optionally `CLOUDINARY_FOLDER` in `backend/.env`.

For Vercel deployment, set the MongoDB and Cloudinary variables in the Vercel
project environment. The included `api/index.js` and `vercel.json` expose the
Express API at the same domain as the frontend.

## Starter endpoint

- `GET /api/health` returns `{ "status": "ok" }`.
- `POST /api/images` uploads an image using `multipart/form-data` with the
  field name `image`. JPEG, PNG, WebP, and GIF files up to 5 MB are supported.
  The response includes a `url` served from `/uploads/`.
- `GET /api/contributions` returns categorized image contributions.
- `POST /api/contributions` adds a contribution using `multipart/form-data`.
  Send `type=image`, `category`, `title`, the `image` file, and optionally
  `description`.

Add API route modules under `src/routes/` and register them in
`src/routes/index.js`. Implement endpoint behavior once the application's API
requirements are defined.

Uploaded files are stored locally in `backend/uploads/`. Use persistent or
object storage when deploying to an environment with temporary filesystems.
