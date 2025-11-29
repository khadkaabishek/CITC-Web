# CITC Web Application

Full-featured MERN stack application for the Computer Engineering Innovation & Tech Club (CITC).

## Features

- **Public Website**: Home, About, Events, Projects, Team, Contact.
- **Authentication**: JWT-based auth with Role-Based Access Control (Admin, Mentor, Member, Guest).
- **Dashboard**: Role-specific dashboards for managing content and viewing activity.
- **Events & Projects**: Browse and manage club activities.
- **Responsive Design**: Built with Tailwind CSS for mobile-first experience.

## Tech Stack

- **Frontend**: React, TypeScript, Vite, Tailwind CSS, React Query, React Hook Form.
- **Backend**: Node.js, Express, TypeScript, MongoDB, Mongoose.
- **DevOps**: Docker, Docker Compose, Nginx, GitHub Actions.

## Prerequisites

- Node.js (v18+)
- MongoDB (Local or Atlas)
- Docker (Optional, for containerized run)

## Local Setup

1.  **Clone the repository**
    ```bash
    git clone <repo-url>
    cd CITC-Web
    ```

2.  **Install Dependencies**
    ```bash
    # Client
    cd client
    npm install

    # Server
    cd ../server
    npm install
    ```

3.  **Environment Variables**
    Create `.env` in `server/` based on `.env.example`:
    ```env
    PORT=5000
    MONGO_URI=mongodb://localhost:27017/citc_db
    JWT_SECRET=your_secret_key
    ```

4.  **Seed Database**
    Populate the database with initial data (Patron, Mentors, Members, Events):
    ```bash
    cd server
    npx ts-node src/seed.ts
    ```

5.  **Run Locally**
    You can run client and server separately:
    ```bash
    # Terminal 1 (Server)
    cd server
    npm run dev

    # Terminal 2 (Client)
    cd client
    npm run dev
    ```

## Docker Setup

Run the entire stack with Docker Compose:

```bash
docker-compose up --build
```
Access the app at `http://localhost:5173` (Client) and `http://localhost:5000` (Server).

## API Documentation

### Auth
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

### Events
- `GET /api/events` - List all events
- `GET /api/events/:slug` - Get single event
- `POST /api/events` - Create event (Admin/Mentor only)
- `POST /api/events/:id/rsvp` - RSVP to event (Protected)

### Projects
- `GET /api/projects` - List all projects
- `POST /api/projects` - Create project (Protected)

## Deployment

### Production Build
1.  **Build Client**
    ```bash
    cd client
    npm run build
    ```
2.  **Build Server**
    ```bash
    cd server
    npm run build
    ```
3.  **Serve**
    Use Nginx to serve the `client/dist` folder and proxy `/api` requests to the running Node.js server.

## License

MIT
