'use client'

import { useTheme } from './components/ThemeProvider'
import ThemeToggle from './components/ThemeToggle'

export default function Home() {
  const { theme } = useTheme()

  return (
    <div className="min-h-screen theme-transition">
      <ThemeToggle />
      
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4 theme-transition">
            Theme Toggle Demo
          </h1>
          <p className="text-lg text-secondary theme-transition">
            Click the theme toggle button in the top-right corner to switch between light and dark modes
          </p>
          <div className="mt-4 text-sm text-tertiary">
            Current theme: <span className="font-semibold capitalize">{theme}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <div className="bg-secondary rounded-lg shadow-primary p-6 theme-transition">
            <h3 className="text-xl font-semibold mb-3">Feature 1</h3>
            <p className="text-secondary">
              This card demonstrates how different elements adapt to theme changes.
              The background, text, and shadows all update automatically.
            </p>
          </div>

          <div className="bg-secondary rounded-lg shadow-primary p-6 theme-transition">
            <h3 className="text-xl font-semibold mb-3">Feature 2</h3>
            <p className="text-secondary">
              Smooth transitions are applied to all theme-related properties,
              creating a polished user experience.
            </p>
          </div>

          <div className="bg-secondary rounded-lg shadow-primary p-6 theme-transition">
            <h3 className="text-xl font-semibold mb-3">Feature 3</h3>
            <p className="text-secondary">
              The theme preference is automatically saved to localStorage
              and restored when you reload the page.
            </p>
          </div>
        </div>

        <div className="bg-tertiary rounded-lg p-8 theme-transition">
          <h2 className="text-2xl font-semibold mb-4 text-center">Theme Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-3">Light Theme</h3>
              <ul className="space-y-2 text-secondary">
                <li>• Clean white backgrounds</li>
                <li>• Dark text for readability</li>
                <li>• Subtle shadows and borders</li>
                <li>• Professional appearance</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-3">Dark Theme</h3>
              <ul className="space-y-2 text-secondary">
                <li>• Dark backgrounds for reduced eye strain</li>
                <li>• Light text for contrast</li>
                <li>• Enhanced shadows for depth</li>
                <li>• Modern, sleek design</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <div className="bg-accent-primary text-white rounded-lg p-6 max-w-2xl mx-auto">
            <h3 className="text-xl font-semibold mb-3">How It Works</h3>
            <p className="text-sm opacity-90">
              The theme system uses CSS custom properties (variables) to define colors and styles.
              When the theme changes, these variables are updated, and all elements automatically
              adapt to the new theme. The theme preference is persisted in localStorage and
              restored on page reload.
            </p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border border-primary rounded-lg p-4 theme-transition">
            <h4 className="font-semibold mb-2">CSS Variables Used</h4>
            <code className="text-sm text-secondary block">
              --background-primary<br/>
              --text-primary<br/>
              --border-primary<br/>
              --shadow-primary
            </code>
          </div>
          
          <div className="border border-primary rounded-lg p-4 theme-transition">
            <h4 className="font-semibold mb-2">Features</h4>
            <ul className="text-sm text-secondary space-y-1">
              <li>• Automatic theme detection</li>
              <li>• localStorage persistence</li>
              <li>• Smooth transitions</li>
              <li>• System preference support</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
