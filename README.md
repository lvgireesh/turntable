
# TableTurn

A multi-tenant restaurant ordering and kitchen management system developed as part of the LogicVeda Web Development Internship.

## Project Overview

TableTurn aims to streamline restaurant operations by bringing menu management, order processing, kitchen coordination, batch-based stock management and business reporting into a single platform.

The project is currently in its initial development phase.

## Current Progress

- GitHub repository setup
- Express backend with TypeScript
- Docker configuration
- Render staging deployment
- Health-check endpoint

## Technology Stack

| Component | Technology |
| --- | --- |
| Frontend | React 18, TypeScript, Vite |
| Backend | Node.js 22, Express, TypeScript |
| Database | PostgreSQL |
| ORM | Prisma |
| Background Jobs | Redis, BullMQ |
| Real-time Communication | Socket.IO |
| Containerisation | Docker |
| CI/CD | GitHub Actions |
| Deployment | Render |

The frontend, database, background jobs, real-time communication and CI/CD pipeline are planned for subsequent development stages.

## Repository Structure

```text
turntable/
├── backend/
│   ├── src/
│   │   └── server.ts
│   ├── .dockerignore
│   ├── Dockerfile
│   ├── package.json
│   ├── package-lock.json
│   └── tsconfig.json
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 22
- npm
- Git
- Docker (optional for local development)

### Installation

Clone the repository:

```bash
git clone https://github.com/lvgireesh/turntable.git
cd turntable/backend
```

Install dependencies:

```bash
npm ci
```

### Development

Start the development server:

```bash
npm run dev
```

The server runs on port 3000 by default.

### Production Build

Compile TypeScript:

```bash
npm run build
```

Start the compiled application:

```bash
npm start
```

### Running with Docker

From the backend directory, build the Docker image:

```bash
docker build -t tableturn-api .
```

Run the container:

```bash
docker run --rm -p 3000:3000 tableturn-api
```

## API Reference

### Health Check

```http
GET /api/v1/health
```

Expected status: `200 OK`

Response:

```json
{
  "status": "ok",
  "service": "turntable-api"
}
```

Local endpoint:

http://localhost:3000/api/v1/health

Staging endpoint:

https://turntable-staging.onrender.com/api/v1/health

## Development Roadmap

- [x] Repository and backend setup
- [x] Docker configuration
- [x] Staging deployment
- [x] Health-check endpoint
- [ ] Company and outlet management
- [ ] Authentication and role-based access control
- [ ] Menu and batch management
- [ ] Order processing
- [ ] Kitchen management
- [ ] Handi and banquet bookings
- [ ] Business reporting
- [ ] Automated testing and CI/CD

## Collaboration

Team members should create separate branches for their assigned tasks and submit pull requests for review before merging changes into the main branch.

Confidential information, credentials and environment files must not be committed to the repository.

## Project Status

Under active development as part of the LogicVeda Web Development Internship.
