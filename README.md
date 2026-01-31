# Next.js Blog Platform with SSG, MDX, SEO & Docker

This project is a blog platform built using **Next.js (Pages Router)** with **Static Site Generation (SSG)**, **MDX support**, **SEO optimization**, and **Docker**.  
It is implemented as part of an intermediate frontend development task.

---

## 🚀 Features

- Static Site Generation using `getStaticProps` and `getStaticPaths`
- Blog posts written in MDX with frontmatter
- Dynamic routing for individual blog posts
- Blog listing with pagination
- Reading time calculation for posts
- Syntax-highlighted code blocks
- Image optimization using `next/image`
- SEO meta tags (title, description, Open Graph, Twitter cards)
- Sitemap (`sitemap.xml`) generated at build time
- RSS feed (`rss.xml`) generated at build time
- Light/Dark theme toggle
- Custom 404 page
- Fully Dockerized setup

---

## 📁 Project Structure

```

nextjs-blog-platform/
├── Dockerfile
├── docker-compose.yml
├── package.json
├── README.md
├── posts/
│   └── my-first-post.mdx
├── public/
│   ├── sitemap.xml
│   ├── rss.xml
│   └── assets
├── scripts/
│   ├── generate-sitemap.js
│   └── generate-rss.js
├── lib/
│   └── posts.js
└── src/
└── pages/
├── index.js
├── blog/
│   ├── index.js
│   └── [page].js
├── posts/
│   └── [slug].js
├── 404.js
└── _app.js

````

---

## 🛠️ Tech Stack

- **Next.js (Pages Router)**
- **React**
- **MDX**
- **Tailwind CSS**
- **Node.js**
- **Docker**
- **Prism.js**
- **gray-matter**

---

## ▶️ Run the Project Locally

Install dependencies:

```bash
npm install
````

Start development server:

```bash
npm run dev
```

The app will be available at:

```
http://localhost:3000
```

---

## 🏗️ Build for Production

```bash
npm run build
npm run start
```

---

## 🐳 Run with Docker

Build and run the application using Docker:

```bash
docker-compose up --build
```

The application will be available at:

```
http://localhost:3000
```

---

## 🔍 SEO Files

The following files are generated at **build time**:

* Sitemap: `/sitemap.xml`
* RSS Feed: `/rss.xml`

These files include:

* Homepage
* Blog listing pages
* All individual blog posts

---
