# Manifest Knowledge Base - Setup & Run Guide

## What Has Been Built

This is a complete recreation of the Manifest Knowledge Base UI matching the exact design from the provided image.

### Components Structure:

1. **Navbar** (`components/Navbar.tsx`)
   - Gray header background
   - Black square logo + "Manifest" text
   - Center navigation: Solutions, Use Case, Guides, Change Log
   - Search input with icon
   - Grid icon button
   - Purple "Get Trials App" button

2. **Left Sidebar** (`components/Sidebar.tsx`)
   - "Category One" section with:
     - Brokers (network icon)
     - Lawyers (square with D icon)
     - Lenders (lightning icon)
   - Separator line
   - "Solutions" section with 5 items (each labeled "Solutions" with unique icons)
   - Bottom purple "Get Trials App" button

3. **Main Content** (`components/QuickStartSection.tsx`)
   - "QuickStart" title with refresh icon
   - Two cards in a grid:
     - Left card: Orange-to-purple gradient with black triangle icon
     - Right card: Solid purple with white dots icon
   - Text below each card

4. **Right Sidebar** (`components/RightSidebar.tsx`)
   - "W Available on this" heading
   - Four "Broker Solutions" links

5. **Footer** (`components/Footer.tsx`)
   - Gray background
   - Links: Solutions, Use Case, Security, About Us, Knowledge Base

### Tech Stack:
- Next.js 14 (static pages)
- Tailwind CSS
- TypeScript
- React 18

## Running the Application

### Prerequisites:
- Node.js 18+ installed
- npm or yarn installed

### Steps:

1. **Navigate to the components directory:**
   ```bash
   cd components
   ```

2. **Install dependencies (if not already installed):**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to: `http://localhost:3000`

### If you encounter issues:

1. **Check if port 3000 is already in use:**
   ```bash
   # Windows PowerShell
   netstat -ano | findstr :3000
   
   # Kill the process if needed (replace PID)
   taskkill /PID <PID> /F
   ```

2. **Clear Next.js cache:**
   ```bash
   rm -rf .next
   npm run dev
   ```

3. **Rebuild:**
   ```bash
   npm run build
   npm run dev
   ```

## Build for Production

```bash
npm run build
npm start
```

The static export will be in the `out` directory.

## Project Structure

```
components/
├── app/
│   ├── globals.css      # Global styles
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Main page
├── components/
│   ├── Navbar.tsx       # Top navigation
│   ├── Sidebar.tsx      # Left sidebar
│   ├── QuickStartSection.tsx  # Main content
│   ├── QuickstartCard.tsx     # Card component
│   ├── RightSidebar.tsx       # Right sidebar
│   ├── Footer.tsx       # Footer
│   └── Icons.tsx        # All icon components
├── constants/
│   └── index.ts         # Constants and data
├── types/
│   └── index.ts         # TypeScript types
└── package.json

```

## Troubleshooting

If you see a blank page:

1. Open browser developer tools (F12)
2. Check the Console tab for errors
3. Check the Network tab to see if files are loading
4. Verify the dev server is running on port 3000

If there are TypeScript errors, run:
```bash
npm run build
```

This will show any compilation errors.
