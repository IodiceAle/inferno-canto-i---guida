const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'app', 'page.tsx');
let content = fs.readFileSync(filePath, 'utf-8');

// Replacement map
const replacements = [
  { regex: /bg-\[#F5F0E6\]/g, replacement: 'bg-bg-primary' },
  { regex: /bg-\[#FDFBF7\]/g, replacement: 'bg-bg-secondary' },
  { regex: /text-\[#F5F0E6\]/g, replacement: 'text-bg-primary' },
  
  { regex: /text-\[#2C241B\]/g, replacement: 'text-text-primary' },
  { regex: /text-\[#40352A\]/g, replacement: 'text-text-secondary' },
  { regex: /text-\[#7A6D5E\]/g, replacement: 'text-text-muted' },
  { regex: /text-\[#9B8C7A\]/g, replacement: 'text-text-muted' }, // Simplified
  { regex: /text-\[#A89E90\]/g, replacement: 'text-text-muted/60' },
  
  { regex: /text-\[#6B1E16\]/g, replacement: 'text-accent-red' },
  { regex: /bg-\[#6B1E16\]/g, replacement: 'bg-accent-red' },
  { regex: /border-\[#6B1E16\]/g, replacement: 'border-accent-red' },
  
  { regex: /text-\[#8B2E24\]/g, replacement: 'text-accent-red-light' },
  { regex: /bg-\[#8B2E24\]/g, replacement: 'bg-accent-red-light' },
  { regex: /shadow-\[#8B2E24\]/g, replacement: 'shadow-accent-red-light' },
  
  { regex: /border-\[#D6CBB8\]/g, replacement: 'border-border-color' },
  { regex: /bg-\[#D6CBB8\]/g, replacement: 'bg-border-color' },
  { regex: /from-\[#F5F0E6\]/g, replacement: 'from-bg-primary' },
  { regex: /via-\[#F5F0E6\]/g, replacement: 'via-bg-primary' },
  { regex: /bg-\[#2d1b11\]/g, replacement: 'bg-bg-primary/95' }, // specific overrides for cover
];

replacements.forEach(({ regex, replacement }) => {
  content = content.replace(regex, replacement);
});

fs.writeFileSync(filePath, content, 'utf-8');
console.log('Replaced hex colors with semantic variables in page.tsx');
