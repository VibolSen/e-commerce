# E-Commerce Platform

This is a full-stack e-commerce application structured as a monorepo. It features a modern React frontend powered by Next.js and a robust backend API powered by Express.js.

## Project Structure

- **`Frontend/`**: A Next.js application using React, TypeScript, Tailwind CSS, Redux Toolkit, and NextAuth.
- **`Backend/`**: An Express.js REST API using TypeScript and Prisma ORM.

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

To install dependencies for both the frontend and backend, run the following command from the root directory:

```bash
npm run install:all
```

### Running Locally

You can start the development servers for the frontend and backend using the root `package.json` scripts.

To run the frontend development server:
```bash
npm run dev:frontend
```

To run the backend development server:
```bash
npm run dev:backend
```

### Building for Production

To build the projects for production:
```bash
npm run build:frontend
npm run build:backend
```
