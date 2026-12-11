# Portfolio

Sitio personal minimalista, estático y bilingüe (español / inglés), hecho con Astro.

## Desarrollo

Requiere Node 22.23.4 o superior. El proyecto fija la versión en `.nvmrc`.

```sh
nvm use
npm install
npm run dev       # http://localhost:4321
npm run build     # genera dist/
npm run preview   # sirve dist/
```

## Dónde está cada cosa

| Qué | Dónde |
|---|---|
| Datos personales y links | `src/site.ts` |
| Textos de la portada, en los dos idiomas | `src/i18n.ts` |
| Casos de estudio | `src/content/cases/es/*.md` y `src/content/cases/en/*.md` (mismo nombre de archivo en los dos idiomas) |
| Estilos y colores (modo claro y oscuro) | `src/styles/global.css` |
| Portada y páginas de casos | `src/components/Home.astro`, `src/components/CasePage.astro` |

## Rutas

- `/` y `/en/`: portada.
- `/casos/<slug>/` y `/en/cases/<slug>/`: cada caso de estudio.

## Pendiente antes de publicar

1. Completar en `src/site.ts`: `city`, `linkedin`, `email` y `cv`. Los links vacíos no se muestran.
2. Si agregás el CV, copiá el PDF a `public/` (por ejemplo `public/cv.pdf`) y poné `cv: '/cv.pdf'`.
3. Confirmar las fechas del freelance en `src/i18n.ts` (hoy dicen "actualidad").
4. Mostrar los casos de estudio a Ravel antes de publicarlos.

## Despliegue en GitHub Pages

El workflow `.github/workflows/deploy.yml` compila y publica en cada push a `main`.

1. En el repo de GitHub: Settings → Pages → Source: **GitHub Actions**.
2. Este sitio está configurado para `https://matiasagbenitez.github.io` (raíz). Para publicarlo ahí tiene que reemplazar el contenido del repo `matiasagbenitez.github.io`.
3. Si preferís publicarlo en otro repo (por ejemplo `portfolio`), la URL va a ser `https://matiasagbenitez.github.io/portfolio/`: agregá `base: '/portfolio'` en `astro.config.mjs`. Los links internos ya toman ese valor.
