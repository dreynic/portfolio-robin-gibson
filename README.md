# Robin Gibson — Personal Portfolio

A modern, clean, and highly optimized developer portfolio website built to showcase my full-stack engineering work, internships, and technical skills. 

This project is built using **Next.js**, **React 19**, **TypeScript**, and **Once UI** components, with content driven by **MDX** files.

---

## 🛠️ Tech Stack

- **Framework:** Next.js (with React Server Components & Turbopack support)
- **Programming Language:** TypeScript
- **UI System:** Once UI Core component library
- **Styling:** SCSS Modules & global design system tokens
- **Content:** MDX (Markdown with JSX) for dynamic rendering of project content
- **Tooling:** Biome & ESLint for fast code formatting and linting
- **Deployment:** Vercel (static site generation with dynamic optimizations)

---

## 📁 Projects Featured

### 1. PAWSITIVE — Pet Adoption Platform (Thesis Project)
- **Tech Stack:** Next.js 14, Laravel 12.2
- **Key Contributions:** Role-based access control (RBAC) authentication, community forums, and responsive user profile pages. 
- **Results:** Scored 80.61 on System Usability Scale (SUS) with "Excellent" Lighthouse results across all metrics.

### 2. AHM Internal Portal — Parking & Vehicle Management (Internship)
- **Tech Stack:** Java (Spring Framework), Oracle DB, HTML, CSS, JavaScript
- **Key Contributions:** Built NQI calculation module (saving 2 hours of manual calculation work), vehicle permit management module, and designed 3 database tables and 2 app interfaces. Shipped with 70 unit/integration/system test cases.

### 3. Personal Portfolio (This website)
- **Tech Stack:** Next.js, TypeScript, Once UI, SCSS, MDX
- **Key Features:** Hiding carousel cards for cleaner work pages, custom logo integration, floating download CV widget on the about page, and custom tech tags.
- **Design Attribution:** Based on the **Magic Portfolio** design by **Serafim** from [21st.dev](https://21st.dev/@serafim/templates/magic-portfolio-for-next-js).

---

## 🚀 Getting Started

**1. Clone the repository**
```bash
git clone https://github.com/dreynic/binflix-v2.git
```

**2. Install dependencies**
```bash
npm install
```

**3. Run the development server**
```bash
npm run dev
```

**4. Build for production**
```bash
npm run build
```

---

## 📝 Folder Structure & Customization

### 1. Main Configurations
- **Content Config:** Edit `src/resources/content.tsx` to change personal information, bio, experiences, skills, and links (including location timezone and WhatsApp contact link).
- **Navigation/Routes Config:** Edit `src/resources/once-ui.config.ts` to toggle routes (e.g. blog or gallery pages).

### 2. Project MDX Files
Projects are defined as Markdown files inside `src/app/work/projects/`. You can edit them to change descriptions, team members, or live site links:
- `ahm-internal-portal.mdx`
- `pawsitive-pet-adoption-platform.mdx`
- `robin-gibson-portfolio.mdx`

### 3. Static Assets
- **Avatar photo:** Replace `public/images/avatar.jpg` with your profile picture.
- **Project images:** Drop project screenshots inside `public/images/projects/[project-slug]/` and reference them in the corresponding MDX frontmatter.
- **Web Icon:** Your custom logo file is saved at `src/app/icon.png` and `public/logo-RG.png`.
- **CV File:** Place your latest CV PDF inside the `public/` directory (currently links to `public/Robin_Gibson_CV_2026.pdf`).