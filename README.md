# Ahmad Raza Saleem

**Lead AI Product Engineer** in Gujranwala, Punjab, Pakistan. I build RAG pipelines, AI agents and multi-tenant SaaS platforms, from the data model to deployment.

[Portfolio](https://raza-bytes.vercel.app/) · [LinkedIn](https://www.linkedin.com/in/raza-bytes) · [Email](mailto:ahmrazsal7@gmail.com) · [CV](public/Ahmad_Raza_Saleem_AI_Engineer_CV.pdf)

## About this repository

This is the source of my portfolio website, built with React, TypeScript, Vite and Tailwind CSS.

```bash
npm install
npm run dev      # local development
npm run build    # type-check and build to dist/
npm run preview  # serve the production build
```

- Content (projects, skills, timeline, contact details): `src/data.ts`
- Colours and animations: `src/index.css`
- Photo, CV and social preview image: `public/`
- CV source: `cv/cv.html` (print to PDF from Chrome, then replace the file in `public/`)

### Deploying to Vercel

Import the repository in Vercel and deploy. `vercel.json` holds the settings, and no environment variables are required. Set `SITE_URL` only if social previews should use a domain other than the Vercel production domain.

### Contact form

Messages are delivered by [Web3Forms](https://web3forms.com). Its access key is public by design and set in `src/components/Contact.tsx`. Set `VITE_WEB3FORMS_KEY` to use a different key, or to an empty value to open the visitor's email app instead.
