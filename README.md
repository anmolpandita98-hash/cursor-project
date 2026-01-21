# Manifest Knowledge Base

A modern Knowledge Base website built with Next.js, TypeScript, and Tailwind CSS, replicating the Manifest UI design exactly.

## Features

- ✅ Complete UI matching the Manifest Knowledge Base design
- ✅ Responsive three-column layout (Header, Sidebars, Main Content, Footer)
- ✅ QuickStart section with two cards (gradient and purple)
- ✅ Detail view that appears when clicking QuickStart cards
- ✅ Static export ready for deployment

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Output**: Static export

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

### Build

```bash
npm run build
```

This will create a static export in the `out` directory.

## Project Structure

```
components/
├── app/
│   ├── page.tsx              # Main page with routing
│   ├── HomeContent.tsx       # Content router component
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles
├── components/
│   ├── Navbar.tsx            # Header navigation
│   ├── Sidebar.tsx           # Left sidebar
│   ├── QuickStartSection.tsx # Main content (list view)
│   ├── QuickstartCard.tsx    # Card component
│   ├── DetailView.tsx        # Detail view component
│   ├── RightSidebar.tsx      # Right sidebar
│   ├── Footer.tsx            # Footer
│   └── Icons.tsx             # Icon components
├── constants/
│   └── index.ts              # App constants
├── types/
│   └── index.ts              # TypeScript types
└── [config files]
```

## Usage

### List View
- Visit the homepage (`/`) to see the QuickStart section with two cards
- Cards display side-by-side with gradient and purple backgrounds

### Detail View
- Click on any QuickStart card to navigate to detail view (`/?id=1` or `/?id=2`)
- Detail view shows a single purple card with content
- Click the refresh icon to return to list view

## Deployment

The project is configured for static export. Deploy the `out` directory to any static hosting service:

- Vercel
- Netlify
- GitHub Pages
- Any static file server

## Pushing to GitHub

Use the provided script or run manually:

**Windows Batch:**
```bash
PUSH_TO_GITHUB.bat
```

**Manual:**
```bash
git init
git remote add origin https://github.com/anmolpandita98-hash/cursor-project.git
git add .
git commit -m "Initial commit"
git branch -M main
git push -u origin main
```

## Repository

https://github.com/anmolpandita98-hash/cursor-project

## License

This project is private and proprietary.
