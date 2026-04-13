# Arquitectura del Proyecto - Learn Starter (Next.js Blog)

## 📋 Descripción General

Este es un blog estático construido con **Next.js**, diseñado para aprender los conceptos fundamentales del framework. El proyecto genera un sitio que renderiza posts desde archivos Markdown, proporciona generación estática (SSG) de páginas y es totalmente optimizable para SEO.

**Tecnologías principales:**
- **Next.js** - Framework React para producción
- **React** - Librería UI
- **Gray Matter** - Parser de YAML frontmatter en Markdown
- **Remark** - Procesador de Markdown
- **Date-fns** - Utilidades para manejo de fechas
- **CSS Modules** - Estilos encapsulados por componente

---

## 📁 Estructura de Carpetas

```
learn-starter/
├── pages/                  # Rutas de la aplicación (Next.js)
│   ├── _app.js            # Componente raíz (envuelve todas las páginas)
│   ├── 404.js             # Página personalizada de error 404
│   ├── index.js           # Página de inicio (home)
│   ├── api/               # Rutas de API (backend)
│   │   └── hello.js       # Ejemplo de endpoint
│   └── posts/
│       └── [id].js        # Página dinámica para posts individuales
│
├── components/            # Componentes React reutilizables
│   ├── layout.js          # Componente principal de layout (header, footer)
│   ├── layout.module.css  # Estilos del layout
│   ├── date.js            # Componente para formatear fechas
│   └── [...otros]
│
├── lib/                   # Lógica de negocio y utilidades
│   └── posts.js           # Funciones para leer y procesar posts
│
├── styles/               # Estilos globales y módulos CSS
│   ├── global.css        # Estilos aplicables a toda la app
│   ├── Home.module.css   # Estilos específicos de la página home
│   └── utils.module.css  # Clases de utilidad reutilizables
│
├── posts/                # Archivos Markdown con el contenido del blog
│   ├── pre-rendering.md
│   └── ssg-ssr.md
│
├── public/               # Archivos estáticos (se sirven directamente)
│   └── img/
│       └── sky.avif      # Imágenes y assets
│
├── package.json          # Dependencias y scripts
├── postcss.config.js     # Configuración de PostCSS
└── README.md             # Documentación actual
```

---

## 🏗️ Cómo Está Construido

### Sistema de Renderizado: Static Site Generation (SSG)

Next.js genera **páginas HTML estáticas en tiempo de construcción**, lo que resulta en:
- ✅ Sitio ultrarrápido (sin servidor)
- ✅ SEO perfecto (HTML pre-renderizado)
- ✅ Bajo costo de hosting

### Flujo de Funcionamiento

```
┌─────────────────────────────────────────────┐
│ 1. npm run build (Construcción)             │
└─────────────────────────────────────────────┘
            ↓
┌─────────────────────────────────────────────┐
│ 2. Next.js procesa archivos en /posts/      │
│    - Lee archivos .md                       │
│    - Extrae metadatos (frontmatter)         │
│    - Convierte Markdown a HTML              │
└─────────────────────────────────────────────┘
            ↓
┌─────────────────────────────────────────────┐
│ 3. Genera rutas dinámicas /posts/[id]       │
│    - Pre-renderiza cada post como HTML      │
└─────────────────────────────────────────────┘
            ↓
┌─────────────────────────────────────────────┐
│ 4. Genera archivos estáticos listos         │
│    para deployment                          │
└─────────────────────────────────────────────┘
```

---

## 📄 Descripción de Cada Componente

### `pages/index.js` - Página Principal

**Qué hace:**
- Muestra la página de inicio (home)
- Renderiza un listado de todos los posts
- Ordena posts por fecha (más recientes primero)

**Funciones clave:**
```javascript
getStaticProps() // Ejecuta en construção, obtiene todos los posts
```

**El contenido:**
- Mensaje de introducción personalizable
- Listado de posts con títulos, enlaces y fechas

### `pages/posts/[id].js` - Página Dinámica del Post

**Qué hace:**
- Renderiza cada post individual
- Convierte Markdown a HTML
- Aplica estilos y componentes del layout

**Funciones clave:**
```javascript
getStaticPaths()   // Define qué posts existen (/posts/pre-rendering, /posts/ssg-ssr, etc.)
getStaticProps()   // Obtiene contenido específico de cada post
```

### `components/layout.js` - Layout/Estructura Principal

**Qué hace:**
- Envuelve todas las páginas con navegación consistente
- Define el título del sitio
- Proporciona header y footer comunes

**Exporta:**
- Componente `Layout` - Wrapper para páginas
- Constante `siteTitle` - Nombre del sitio

### `lib/posts.js` - Lógica de Posts

**Funciones principales:**

| Función | Qué hace |
|---------|----------|
| `getSortedPostsData()` | Lee todos los posts y los ordena por fecha |
| `getAllPostIds()` | Retorna lista de IDs de posts (para rutas dinámicas) |
| `getPostData(id)` | Obtiene contenido completo de un post específico |

**Cómo procesa posts:**
1. Lee archivos .md del directorio `/posts/`
2. Extrae **frontmatter** (metadatos YAML) usando `gray-matter`
3. Convierte Markdown a HTML usando `remark`

---

## 📝 Formato de los Posts Markdown

Los archivos en `/posts/` deben tener este formato:

```markdown
---
title: 'Mi Primer Post'
date: '2024-01-15'
author: 'Tu Nombre'
description: 'Una breve descripción del post'
---

# Contenido del Post

Este es el contenido en Markdown que se convertirá a HTML.

## Secciones

Puedes usar toda la sintaxis de Markdown.
```

**Campos disponibles:**
- `title` - Título del post (se muestra en listados)
- `date` - Fecha de publicación (formato YYYY-MM-DD)
- `author` - Autor del post
- `description` - Descripción breve (útil para SEO)

---

## 🚀 Scripts Disponibles

```bash
npm run dev      # Inicia servidor de desarrollo (http://localhost:3000)
npm run build    # Crea la versión optimizada para producción
npm start        # Inicia el servidor en modo producción
```

---

## 🔍 Cómo Implementar SEO

### 1. **Meta Tags Globales en Layout**

Edita `components/layout.js` para agregar meta tags importantes:

```javascript
import Head from 'next/head';

export default function Layout({ children, home }) {
  return (
    <>
      <Head>
        {/* Meta tags globales */}
        <meta name="description" content="Descripción del sitio" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content={siteTitle} />
        <meta property="og:description" content="Descripción del sitio" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="/path/to/image.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>
      {children}
    </>
  );
}
```

### 2. **Meta Tags Específicos por Post**

En `pages/posts/[id].js`, personaliza cada post:

```javascript
import Head from 'next/head';

export default function Post({ postData }) {
  return (
    <Layout>
      <Head>
        <title>{postData.title}</title>
        <meta name="description" content={postData.description || postData.excerpt} />
        
        {/* Open Graph (para redes sociales) */}
        <meta property="og:title" content={postData.title} />
        <meta property="og:description" content={postData.description} />
        <meta property="og:type" content="article" />
        <meta property="article:published_time" content={postData.date} />
        <meta property="article:author" content={postData.author} />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={postData.title} />
        <meta name="twitter:description" content={postData.description} />
      </Head>
      <article>
        <h1>{postData.title}</h1>
        <div dangerouslySetInnerHTML={{ __html: postData.contentHtml }} />
      </article>
    </Layout>
  );
}
```

### 3. **Agregar Sitemap.xml**

Crea `pages/sitemap.xml.js`:

```javascript
import { getSortedPostsData } from '../lib/posts';

function generateSiteMap(posts) {
  return `<?xml version="1.0" encoding="UTF-8"?>
   <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
     <url>
       <loc>https://tudominio.com</loc>
     </url>
     ${posts
       .map(({ id }) => {
         return `
       <url>
           <loc>${`https://tudominio.com/posts/${id}`}</loc>
       </url>
     `;
       })
       .join('')}
   </urlset>
 `;
}

export async function getServerSideProps({ res }) {
  const posts = getSortedPostsData();
  const sitemap = generateSiteMap(posts);

  res.setHeader('Content-Type', 'text/xml');
  res.write(sitemap);
  res.end();

  return {
    props: {},
  };
}

export default function Sitemap() {}
```

### 4. **Agregar Robots.txt**

Crea `public/robots.txt`:

```
User-agent: *
Allow: /
Disallow: /admin
Sitemap: https://tudominio.com/sitemap.xml
```

### 5. **Canonical URLs**

En `pages/posts/[id].js`, agrega:

```javascript
<Head>
  <link rel="canonical" href={`https://tudominio.com/posts/${id}`} />
</Head>
```

### 6. **Structured Data (Schema.org)**

Agrega JSON-LD para que Google entienda mejor tu contenido:

```javascript
<Head>
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: postData.title,
        description: postData.description,
        datePublished: postData.date,
        author: {
          '@type': 'Person',
          name: postData.author,
        },
      }),
    }}
  />
</Head>
```

### 7. **Optimizar Imágenes**

Usa el componente `Image` de Next.js en lugar de `<img>`:

```javascript
import Image from 'next/image';

<Image
  src="/img/sky.avif"
  alt="Descripción significativa de la imagen"
  width={400}
  height={300}
  priority={false}
/>
```

### 8. **Mejorar Performance (Lighthouse)**

- ✅ El sitio es SSG → Rápido por defecto
- ✅ Agregar `next/image` para imágenes optimizadas
- ✅ Minimizar CSS y JavaScript
- ✅ Comprimir imágenes (AVIF, WebP)

### 9. **Checklist SEO Técnico**

- [ ] Title tags únicos y descriptivos en cada página
- [ ] Meta descriptions (120-160 caracteres)
- [ ] Meta robots (index, follow)
- [ ] Open Graph tags para redes sociales
- [ ] Canonical URLs
- [ ] Schema.org JSON-LD
- [ ] Mobile-friendly design (responsive)
- [ ] Velocidad de carga < 3s (Lighthouse)
- [ ] Sitemap.xml en robots.txt
- [ ] Imágenes optimizadas con alt text
- [ ] URLs amigables (slugs legibles)
- [ ] Encabezados (H1, H2, H3) bien organizados

---

## 📊 Monitoreo SEO

Herramientas recomendadas:

1. **Google Search Console** - Verificar indexación
2. **Google Analytics** - Tráfico y comportamiento
3. **Lighthouse** (Chrome DevTools) - Performance y SEO
4. **Screaming Frog** - Análisis de estructura
5. **Semrush / Ahrefs** - Keywords y posicionamiento

---

## 🔧 Configuración Recomendada

### Agregar `next.config.js` con optimizaciones:

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  // Habilitar SWR (Stale-While-Revalidate)
  revalidate: 3600, // Revalidar cada hora
  
  // Compresión Gzip
  compress: true,
  
  // Seguridad
  headers: async () => {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
```

---

## 📚 Recursos Útiles

- [Documentación oficial de Next.js](https://nextjs.org/docs)
- [Next.js SEO Best Practices](https://nextjs.org/learn/seo/introduction-to-seo)
- [Schema.org](https://schema.org)
- [Open Graph Protocol](https://ogp.me/)
- [Google Search Central](https://developers.google.com/search)

---

## 👥 Notas para el Desarrollador

- **Este es un proyecto de aprendizaje**, ideal para entender cómo Next.js maneja SSG
- Todos los posts se pre-renderizan en tiempo de build
- El rendimiento es excelente por defecto
- Los cambios en posts requieren un nuevo build (`npm run build`)
- Para agregar más functionality, considera usar **Incremental Static Regeneration (ISR)**

---

Generated: 2024
