# Shaik Kamil — Portfolio

Personal portfolio of **Shaik Kamil**, Backend & Full-Stack Developer (Bapatla, Andhra Pradesh, India).

Built with Next.js 16, React 19, TypeScript (strict), Tailwind CSS v4 and Motion.

## Run locally

```bash
npm install && npm run dev
```

Open http://localhost:3000. No environment variables are required.

## Where the content lives

| What                                       | File                                              |
| ------------------------------------------ | ------------------------------------------------- |
| Name, roles, email, phone, resume, socials | `src/config/hero.ts`                              |
| Experience                                 | `src/config/experience.ts`                        |
| Tech stack carousel, skill groups, tools   | `src/config/skills.tsx`                           |
| LeetCode stats, education, certification   | `src/config/proofOfWork.ts`                       |
| Projects (one MDX file each)               | `src/data/projects/*.mdx`                         |
| Project cover images                       | `public/projects/`                                |
| Resume PDF                                 | `public/Shaik_Kamil_Resume.pdf`                   |
| Profile photo / avatar switch card         | `public/assets/profile.webp`, `avatar-quote.webp` |
| LeetCode username                          | `src/config/leetcode.ts`                          |
| Closing quote                              | `src/config/quote.ts`                             |
| SEO / site URL                             | `src/config/meta.ts` (or `SITE_URL` env var)      |

## Optional environment variables

Copy `.env.example` to `.env.local` if you want them:

- `SITE_URL` — your deployed URL (used for SEO, sitemap, Open Graph).
- `GITHUB_TOKEN` — higher GitHub API rate limits for the activity heatmap.
- `RESEND_API_KEY`, `CONTACT_EMAIL`, `RESEND_FROM_EMAIL` — send contact-form messages by email. Without them the form opens the visitor's mail app addressed to you.

## Credit

Design and code are based on [devfolio-v2](https://github.com/igmoni/devfolio-v2) by Mohan S P ([@igmoni](https://github.com/igmoni)).
