# Portfolio de Landry Tido

Site : [landry-portfolio.vercel.app](https://landry-portfolio.vercel.app)

Construit avec Next.js, TypeScript, Tailwind CSS, Motion, next-themes et EmailJS. Disponible en français et en anglais.

## Structure

- `components/content.ts` : projets, stage, compétences et formation (FR/EN)
- `components/` : sections de la page
- `src/app/` : page, métadonnées et sitemap

## Lancer en local

```bash
npm install
npm run dev
```

Le formulaire de contact a besoin d'un fichier `.env.local` :

```
NEXT_PUBLIC_EMAILJS_SERVICE_ID=
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=
NEXT_PUBLIC_EMAILJS_USER_ID=
```

## Licence

[MIT](https://opensource.org/licenses/MIT)
