# Next.js Problem Solutions

This repository contains solutions to 9 different Next.js problems, each demonstrating various web development concepts and techniques.

## Problems Overview

### Problem 2: Pagination in Next.js
- **Location**: `problem2/`
- **Description**: Implement paginated product listing using Dummy API
- **Features**: 
  - Display 10 products per page
  - Next/Previous navigation
  - URL query parameter updates
  - Responsive product grid

### Problem 3: Debounced Search Input
- **Location**: `problem3/`
- **Description**: Search bar with debounced API calls using Open Library API
- **Features**:
  - 1-second debouncing
  - Dropdown search results
  - Book information display
  - Efficient API handling

### Problem 4: API Rate Limiting
- **Location**: `problem4/`
- **Description**: Custom rate limiter middleware for Next.js API routes
- **Features**:
  - 10 requests per minute per IP
  - 429 status code for exceeded limits
  - In-memory request tracking
  - Testing interface

### Problem 5: Authentication & Role-Based Access Control
- **Location**: `problem5/`
- **Description**: NextAuth.js implementation with RBAC
- **Features**:
  - User sign in/out
  - Role-based page protection
  - Admin, user, and guest roles
  - Protected routes for dashboard and admin

### Problem 6: Infinite Scrolling Product List
- **Location**: `problem6/`
- **Description**: Infinite scroll using IntersectionObserver API
- **Features**:
  - Automatic product loading
  - Scroll-based pagination
  - Product grid with images
  - Reset functionality

### Problem 7: Custom Toast Notification System
- **Location**: `problem7/`
- **Description**: Reusable toast component without external libraries
- **Features**:
  - Success, error, and info types
  - Auto-dismiss after 3 seconds
  - Manual close button
  - Smooth animations

### Problem 8: Comment Section with Nested Replies
- **Location**: `problem8/`
- **Description**: Recursive comment system with nested replies
- **Features**:
  - Add top-level comments
  - Reply to any comment
  - Recursive rendering
  - Maximum nesting depth (5 levels)

### Problem 9: Light/Dark Mode Toggle
- **Location**: `problem9/`
- **Description**: Theme switching with localStorage persistence
- **Features**:
  - Light/dark mode toggle
  - CSS custom properties
  - Smooth transitions
  - Automatic preference detection

### Problem 10: File Upload with Preview
- **Location**: `problem10/`
- **Description**: Image upload with live preview functionality
- **Features**:
  - Drag and drop upload
  - Live image preview
  - File validation
  - Multiple file management

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

Each problem is a separate Next.js application. To run any specific problem:

1. Navigate to the problem directory:
   ```bash
   cd problem2  # or any other problem number
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Running All Problems

To run all problems simultaneously, you can open multiple terminal windows and run each one on different ports:

```bash
# Terminal 1
cd problem2 && npm run dev

# Terminal 2  
cd problem3 && npm run dev -- -p 3001

# Terminal 3
cd problem4 && npm run dev -- -p 3002

# And so on...
```

## Technology Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: TailwindCSS (via CSS classes)
- **Authentication**: NextAuth.js (Problem 5)
- **State Management**: React hooks
- **API**: Built-in Next.js API routes

## Key Features Demonstrated

- **Modern React Patterns**: Hooks, context, custom hooks
- **Next.js Features**: API routes, middleware, layouts
- **Performance**: Debouncing, infinite scroll, lazy loading
- **Security**: Rate limiting, authentication, role-based access
- **UX**: Toast notifications, theme switching, file previews
- **Responsive Design**: Mobile-first approach with TailwindCSS

## File Structure

Each problem follows this structure:
```
problemX/
├── app/
│   ├── components/     # React components
│   ├── api/           # API routes
│   ├── globals.css    # Global styles
│   ├── layout.tsx     # Root layout
│   └── page.tsx       # Main page
├── package.json       # Dependencies
├── next.config.js     # Next.js config
└── tsconfig.json      # TypeScript config
```

## Notes

- All problems are built without external UI libraries (as per requirements)
- Each solution is self-contained and can run independently
- Code follows modern React and Next.js best practices
- Responsive design implemented across all problems
- Error handling and user feedback included where appropriate

## Contributing

Feel free to submit issues or improvements for any of the problems. Each solution can be enhanced with additional features or optimizations.
