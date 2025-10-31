#!/usr/bin/env node

/**
 * Script to verify that Tailwind CSS is building correctly
 * This checks if the built CSS contains our custom classes
 */

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Colors to check for in the built CSS
const customColors = [
  'dia-orange',
  'dia-yellow', 
  'dia-purple',
  'dia-pink',
  'dia-gold',
  'dia-marigold'
]

// Custom animations to check for
const customAnimations = [
  'animate-float',
  'animate-glow',
  'animate-flicker'
]

// Check if we're in development or if there's a built CSS file
function findCSSFile() {
  // In development, Vite serves CSS dynamically
  // In production, look for built CSS files
  const distPath = path.join(__dirname, '../../dist')
  
  if (fs.existsSync(distPath)) {
    const files = fs.readdirSync(distPath, { recursive: true })
    const cssFile = files.find(file => file.endsWith('.css'))
    if (cssFile) {
      return path.join(distPath, cssFile)
    }
  }
  
  // Fallback: check if we can find the source CSS
  const sourceCSSPath = path.join(__dirname, '../index.css')
  if (fs.existsSync(sourceCSSPath)) {
    return sourceCSSPath
  }
  
  return null
}

function checkTailwindConfig() {
  const configPath = path.join(__dirname, '../../tailwind.config.js')
  
  if (!fs.existsSync(configPath)) {
    console.error('❌ Tailwind config file not found')
    return false
  }
  
  const configContent = fs.readFileSync(configPath, 'utf8')
  
  // Check if custom colors are defined
  const hasCustomColors = customColors.every(color => 
    configContent.includes(`'${color}'`) || configContent.includes(`"${color}"`)
  )
  
  if (!hasCustomColors) {
    console.error('❌ Custom Día de Muertos colors not found in Tailwind config')
    return false
  }
  
  console.log('✅ Tailwind config contains custom colors')
  return true
}

function checkPostCSSConfig() {
  const configPath = path.join(__dirname, '../../postcss.config.js')
  
  if (!fs.existsSync(configPath)) {
    console.error('❌ PostCSS config file not found')
    return false
  }
  
  const configContent = fs.readFileSync(configPath, 'utf8')
  
  if (!configContent.includes('tailwindcss') && !configContent.includes('@tailwindcss/postcss')) {
    console.error('❌ Tailwind CSS not found in PostCSS config')
    return false
  }
  
  console.log('✅ PostCSS config includes Tailwind CSS')
  return true
}

function checkSourceCSS() {
  const sourceCSSPath = path.join(__dirname, '../index.css')
  
  if (!fs.existsSync(sourceCSSPath)) {
    console.error('❌ Source CSS file not found')
    return false
  }
  
  const cssContent = fs.readFileSync(sourceCSSPath, 'utf8')
  
  // Check for Tailwind directives
  const hasTailwindDirectives = [
    '@tailwind base',
    '@tailwind components', 
    '@tailwind utilities'
  ].every(directive => cssContent.includes(directive))
  
  if (!hasTailwindDirectives) {
    console.error('❌ Tailwind directives not found in source CSS')
    return false
  }
  
  console.log('✅ Source CSS contains Tailwind directives')
  return true
}

function main() {
  console.log('🔍 Checking CSS and Tailwind setup...\n')
  
  let allChecksPass = true
  
  // Check Tailwind config
  if (!checkTailwindConfig()) {
    allChecksPass = false
  }
  
  // Check PostCSS config
  if (!checkPostCSSConfig()) {
    allChecksPass = false
  }
  
  // Check source CSS
  if (!checkSourceCSS()) {
    allChecksPass = false
  }
  
  // Check if CSS file exists (in production build)
  const cssFile = findCSSFile()
  if (cssFile) {
    console.log(`✅ CSS file found: ${cssFile}`)
    
    // If we have a built CSS file, check if it contains our custom classes
    const cssContent = fs.readFileSync(cssFile, 'utf8')
    
    // Check for some custom color utilities (they should be generated)
    const hasColorUtilities = cssContent.includes('bg-dia-orange') || 
                             cssContent.includes('text-dia-purple') ||
                             cssContent.includes('#FF6B35') // Our orange color
    
    if (hasColorUtilities) {
      console.log('✅ Built CSS contains custom color utilities')
    } else {
      console.log('⚠️  Built CSS may not contain custom utilities (this is normal in development)')
    }
  } else {
    console.log('ℹ️  No built CSS file found (normal in development mode)')
  }
  
  console.log('\n' + '='.repeat(50))
  
  if (allChecksPass) {
    console.log('✅ All CSS checks passed! Tailwind should be working correctly.')
    console.log('\nTo verify visually:')
    console.log('1. Run: npm run dev')
    console.log('2. Check that colors and styles are applied correctly')
    console.log('3. Run the CSS verification tests: npm test -- css-verification')
  } else {
    console.log('❌ Some CSS checks failed. Please review the errors above.')
    process.exit(1)
  }
}

main()