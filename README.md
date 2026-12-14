This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Blog admin portal

- Write posts at `/admin`. Create the first admin, or reset an admin's password, with `npm run admin:password`
  (on the live server: the **Create blog admin** GitHub workflow). Admins add writers on the **Team** page.
- Posts, the login and uploaded images live in `data/` (git-ignored). Back this folder up.
- Set `BLOG_DATA_DIR` to keep that folder somewhere else. In production it must be outside the deploy folder.
- The site now needs a Node 22 server instead of static hosting. See [deploy/README.md](deploy/README.md).

## Products and inquiries

- Product pages are data: add a file in `content/products/` and list it in `content/products/index.ts`.
- Contact form messages are stored in the same database as the blog. Read them at `/admin/inquiries`.
