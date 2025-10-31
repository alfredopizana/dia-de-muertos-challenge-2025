#!/usr/bin/env node

/**
 * Bundle analysis script to help identify optimization opportunities
 */

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

function analyzeBundle() {
  const distPath = path.join(__dirname, '../dist')
  
  if (!fs.existsSync(distPath)) {
    console.log('❌ No build found. Run "npm run build" first.')
    return
  }

  console.log('📊 Bundle Analysis\n')

  // Analyze assets
  const assetsPath = path.join(distPath, 'assets')
  if (fs.existsSync(assetsPath)) {
    const files = fs.readdirSync(assetsPath)
    
    let totalSize = 0
    const fileAnalysis = []

    files.forEach(file => {
      const filePath = path.join(assetsPath, file)
      const stats = fs.statSync(filePath)
      const sizeKB = Math.round(stats.size / 1024)
      totalSize += stats.size
      
      fileAnalysis.push({
        name: file,
        size: sizeKB,
        type: path.extname(file),
      })
    })

    // Sort by size
    fileAnalysis.sort((a, b) => b.size - a.size)

    console.log('📁 Asset Files:')
    fileAnalysis.forEach(file => {
      const sizeColor = file.size > 500 ? '🔴' : file.size > 200 ? '🟡' : '🟢'
      console.log(`  ${sizeColor} ${file.name}: ${file.size} KB`)
    })

    console.log(`\n📦 Total Bundle Size: ${Math.round(totalSize / 1024)} KB`)

    // Recommendations
    console.log('\n💡 Optimization Recommendations:')
    
    const largeFiles = fileAnalysis.filter(f => f.size > 300)
    if (largeFiles.length > 0) {
      console.log('  🔴 Large files detected:')
      largeFiles.forEach(file => {
        console.log(`    - ${file.name} (${file.size} KB) - Consider code splitting`)
      })
    }

    const jsFiles = fileAnalysis.filter(f => f.type === '.js')
    const cssFiles = fileAnalysis.filter(f => f.type === '.css')
    
    if (jsFiles.length > 0) {
      const totalJS = jsFiles.reduce((sum, f) => sum + f.size, 0)
      console.log(`  📜 JavaScript: ${totalJS} KB`)
      if (totalJS > 500) {
        console.log('    - Consider lazy loading components')
        console.log('    - Use dynamic imports for less critical features')
      }
    }

    if (cssFiles.length > 0) {
      const totalCSS = cssFiles.reduce((sum, f) => sum + f.size, 0)
      console.log(`  🎨 CSS: ${totalCSS} KB`)
      if (totalCSS > 50) {
        console.log('    - Consider purging unused CSS')
        console.log('    - Use critical CSS loading')
      }
    }

    // Performance budget check
    console.log('\n🎯 Performance Budget Check:')
    const budgets = {
      'Total Bundle': { current: Math.round(totalSize / 1024), budget: 500 },
      'JavaScript': { current: jsFiles.reduce((sum, f) => sum + f.size, 0), budget: 300 },
      'CSS': { current: cssFiles.reduce((sum, f) => sum + f.size, 0), budget: 50 },
    }

    Object.entries(budgets).forEach(([name, { current, budget }]) => {
      const status = current <= budget ? '✅' : '❌'
      const percentage = Math.round((current / budget) * 100)
      console.log(`  ${status} ${name}: ${current} KB / ${budget} KB (${percentage}%)`)
    })

  } else {
    console.log('❌ No assets folder found in build')
  }

  // Check for common optimization opportunities
  console.log('\n🔍 Code Analysis:')
  
  // Check for large dependencies
  const packageJsonPath = path.join(__dirname, '../package.json')
  if (fs.existsSync(packageJsonPath)) {
    const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'))
    const dependencies = Object.keys(packageJson.dependencies || {})
    
    const heavyDependencies = [
      'lodash', 'moment', 'axios', 'react-router-dom', '@reduxjs/toolkit'
    ]
    
    const foundHeavy = dependencies.filter(dep => heavyDependencies.includes(dep))
    if (foundHeavy.length > 0) {
      console.log('  📦 Heavy dependencies found:')
      foundHeavy.forEach(dep => {
        console.log(`    - ${dep} - Consider lighter alternatives or tree shaking`)
      })
    }
  }

  console.log('\n✨ Optimization Tips:')
  console.log('  1. Use React.lazy() for route-based code splitting')
  console.log('  2. Implement image lazy loading')
  console.log('  3. Use dynamic imports for heavy features')
  console.log('  4. Enable gzip compression on your server')
  console.log('  5. Consider using a CDN for static assets')
  console.log('  6. Optimize images (WebP format, proper sizing)')
  console.log('  7. Remove unused CSS with PurgeCSS')
}

analyzeBundle()