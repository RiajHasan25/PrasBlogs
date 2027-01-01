# Pra'sBlogs API

A small REST API for the Pra'sBlogs personal blog. Built with Express 5,
Mongoose 8 and Zod 4, using CommonJS.

It serves published post metadata and like counts, accepts newsletter
subscriptions, and receives contact form messages. There is no
authentication yet, and post content itself lives in the static frontend,
not in this API.

## Requirements

- Node.js 20 or later
- A MongoDB database (local or Atlas). The server will not start without one.

## Setup

```bash
npm install
cp .env.example .env
```

Then fill in `.env`:

| Variable | Required | Description |
| --- | --- | --- |
| `MONGODB_URI` | Yes | MongoDB connection string |
| `PORT` | No | Port to listen on, defaults to `5000` |
| `NODE_ENV` | No | Set to `development` to enable request logging |
| `CLIENT_ORIGIN` | No | Comma separated list of allowed CORS origins |

If `CLIENT_ORIGIN` is not set, `http://localhost:4321` and
`https://riajhasan25.github.io` are allowed.

## Run

```bash
npm run dev    # nodemon, restarts on change
npm start      # plain node, for production
```

The database connects first. If the connection fails, the process exits
instead of serving requests without a database.

## API

| Method | Endpoint | Success response |
| --- | --- | --- |
| GET | `/api/health` | `200 { "status": "ok", "database": "connected" }`, or `503` when the database is down |
| GET | `/api/posts` | Array of published posts, newest first |
| GET | `/api/posts/:slug/likes` | `{ "likes": number }` |
| POST | `/api/posts/:slug/like` | `{ "slug": string, "likes": number }` |
| POST | `/api/newsletter` | `201 { "message": "Subscription received." }` |
| POST | `/api/contact` | `201 { "message": "Message received. Thank you." }` |

### Request bodies

Newsletter:

```json
{ "email": "you@example.com" }
```

Contact:

```json
{
  "name": "Your name",
  "email": "you@example.com",
  "subject": "Hello",
  "message": "Your message here."
}
```

Unknown fields are ignored. Strings are trimmed, and emails are
lowercased before saving.

## Validation limits

- Newsletter email: valid email, maximum 254 characters
- Contact name: 2 to 100 characters after trimming
- Contact email: valid email, maximum 254 characters
- Contact subject: 3 to 160 characters after trimming
- Contact message: 10 to 5000 characters after trimming
- Post slug: 1 to 200 characters
- JSON request body: maximum 20 KB

The same limits are enforced twice, once by Zod before the controller
runs and again by the Mongoose schema before saving.

## Errors

All errors return JSON. Validation failures list every problem field:

```json
{
  "status": "fail",
  "message": "Please check the submitted data.",
  "errors": [
    { "field": "email", "message": "Please provide a valid email address." }
  ]
}
```

Other errors return a status and a message:

```json
{ "status": "fail", "message": "Post not found." }
```

| Status | When |
| --- | --- |
| `400` | Validation failed, or an invalid value reached the database |
| `404` | Unknown route, or post not found / not published |
| `409` | Email already subscribed, or another unique field already exists |
| `503` | Database unavailable |
| `500` | Unexpected server error. Details are logged, never sent to the client |

## Security

- Helmet security headers
- CORS restricted to the `CLIENT_ORIGIN` allowlist
- Rate limit of 300 requests per IP per 15 minutes across `/api`
- JSON body limited to 20 KB
- Only validated, whitelisted fields reach the database
- Internal error details are hidden from responses
- Morgan request logging in development only

## Project structure

```text
app.js            Express app, middleware and route mounting
server.js         Startup, database connection, graceful shutdown
config/           Database connection
routes/           One router per resource
controllers/      Request handlers
models/           Mongoose schemas
validators/       Zod schemas
middlewares/      Validation, 404 and global error handling
utils/            AppError class
```

## Notes

- Likes are anonymous and not deduplicated, so the same visitor can like
  a post more than once.
- Posts are created directly in the database. There is no admin endpoint yet.
