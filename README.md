# Sample Backend AWS

A simple Express + TypeScript + MongoDB backend for learning AWS EC2 deployment.

## Features

- Express.js REST API
- TypeScript
- MongoDB with Mongoose
- CRUD operations for User model
- Health check endpoints
- Environment variable configuration

## Setup

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Configure environment variables:**

   ```bash
   cp .env.example .env
   ```

   Then edit `.env` and add your MongoDB connection string.

3. **Run in development:**

   ```bash
   npm run dev
   ```

4. **Build for production:**

   ```bash
   npm run build
   ```

5. **Run production build:**
   ```bash
   npm start
   ```

## API Endpoints

### Health Check

- `GET /` - Root endpoint
- `GET /api/health` - Health check

### Users

- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create new user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

## Example User Object

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "age": 30
}
```

## AWS EC2 Deployment Steps

1. Build the project: `npm run build`
2. Copy files to EC2 instance
3. Install Node.js and npm on EC2
4. Install production dependencies: `npm install --production`
5. Set environment variables
6. Run with: `npm start` or use PM2 for process management

## Environment Variables

- `PORT` - Server port (default: 3000)
- `MONGODB_URI` - MongoDB connection string
- `NODE_ENV` - Environment (development/production)
