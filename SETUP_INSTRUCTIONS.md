# Setup Instructions

## Prerequisites
Make sure you have Node.js and npm installed on your system. If not:
1. Download Node.js from https://nodejs.org/ (includes npm)
2. Install it
3. Restart your terminal/IDE

## Installation & Running

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to http://localhost:3000

## Project Structure

All components are in the `components/` folder:
- `Navbar.tsx` - Header with navigation
- `Sidebar.tsx` - Left sidebar  
- `RightSidebar.tsx` - Right sidebar
- `QuickStartSection.tsx` - Main content
- `ArticleCard.tsx` - Article cards
- `Footer.tsx` - Footer
- `Icons.tsx` - Icon components

The main page is in `app/page.tsx`

## Build for Production

```bash
npm run build
```

This creates a static export in the `out/` folder.
