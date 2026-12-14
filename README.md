# Ashwini Raut — Portfolio

Personal portfolio for Ashwini Raut, Software Developer. Built with Next.js, React, TypeScript, and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Update content

Profile, skills, experience, education, and project cards live in `src/lib/site.ts`.

- GitHub profile and project links live in `src/lib/site.ts`. Project images are in `public/projects`.

## Contact form

The form validates every submission. It only delivers messages when `CONTACT_FORM_ENDPOINT` is set to an `https` URL in `.env.local`. Copy `.env.example` to start. Until that endpoint is configured, the form tells visitors to email ashwini18jan@gmail.com.

## Resume

- Browser copy: `/resume`
- PDF download: `/resume/pdf`
