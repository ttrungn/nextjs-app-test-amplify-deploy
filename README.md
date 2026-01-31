# Omninvestor Web

A Next.js web application with AWS Cognito authentication.

## Prerequisites

- Node.js 18+
- npm or yarn

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

Copy the example environment file and update with your values:

```bash
cp .env.example .env.local
```

Update the following variables in `.env.local`:

```
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_AWS_COGNITO_USER_POOL_ID=your_user_pool_id
NEXT_PUBLIC_AWS_COGNITO_POOL_CLIENT_ID=your_pool_client_id
```

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command          | Description               |
| ---------------- | ------------------------- |
| `npm run dev`    | Start development server  |
| `npm run build`  | Build for production      |
| `npm run start`  | Start production server   |
| `npm run lint`   | Run ESLint                |
| `npm run format` | Format code with Prettier |

## Tech Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- AWS Amplify (Cognito)
- TanStack Query
- Zustand
