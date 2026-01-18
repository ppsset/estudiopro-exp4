# Electrical Installation Design Hub

A responsive Next.js (App Router) workspace for electrical installation design teams. Includes News, As-built Design Tools, Projects, and Knowledge Library flows with mock data.

## Tech Stack

- Next.js + React + TypeScript
- Tailwind CSS
- Prisma (PostgreSQL)
- NextAuth (credentials-ready)

## Local Development

```bash
npm install
npm run dev
```

## Environment Variables

Create a `.env` file and define:

```
DATABASE_URL="postgresql://user:password@localhost:5432/electrical_hub"
NEXTAUTH_SECRET="replace-with-a-secret"
NEXTAUTH_URL="http://localhost:3000"
```

## Prisma

```bash
npm run prisma:generate
npm run prisma:migrate
```

## Deployment (Vercel)

1. Push the repo to GitHub.
2. Create a new Vercel project and import the repository.
3. Add the environment variables from above in Vercel project settings.
4. Ensure the database is reachable from Vercel and run migrations.
5. Deploy.

## Notes

- Calculation modules are ready for formula iteration; mock outputs illustrate layout.
- Reference notes are informational only and do not constitute compliance guidance.
