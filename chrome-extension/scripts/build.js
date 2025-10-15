#!/usr/bin/env node

/**
 * AHGI QuickScreen - Build Script
 * Prepare extension for distribution
 */

const fs = require('fs');
const path = require('path');

console.log('🔨 Building AHGI QuickScreen Extension...\n');

// Check if all required files exist
const requiredFiles = [
  'manifest.json',
  'popup/popup.html',
  'popup/popup.css',
  'popup/popup.js',
  'background/background.js',
  'options/options.html',
  'options/options.css',
  'options/options.js',
  'icons/icon16.png',
  'icons/icon32.png',
  'icons/icon48.png',
  'icons/icon128.png'
];

let allFilesExist = true;

console.log('📋 Checking required files...\n');

requiredFiles.forEach(file => {
  const filePath = path.join(__dirname, '..', file);
  if (fs.existsSync(filePath)) {
    console.log(`✓ ${file}`);
  } else {
    console.log(`✗ ${file} - MISSING!`);
    allFilesExist = false;
  }
});

if (!allFilesExist) {
  console.log('\n❌ Build failed: Some required files are missing.');
  console.log('\n📝 Missing icons? Read icons/README.md for instructions.');
  process.exit(1);
}

console.log('\n✅ All required files present!');

// Validate manifest.json
console.log('\n🔍 Validating manifest.json...');

try {
  const manifestPath = path.join(__dirname, '..', 'manifest.json');
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  
  if (!manifest.manifest_version) {
    throw new Error('manifest_version is required');
  }
  
  if (!manifest.name) {
    throw new Error('name is required');
  }
  
  if (!manifest.version) {
    throw new Error('version is required');
  }
  
  console.log(`✓ Manifest valid - v${manifest.version}`);
  
} catch (error) {
  console.log(`✗ Manifest validation failed: ${error.message}`);
  process.exit(1);
}

// Check icon sizes
console.log('\n🖼️  Validating icon sizes...');

const iconSizes = [
  { file: 'icon16.png', expectedSize: 16 },
  { file: 'icon32.png', expectedSize: 32 },
  { file: 'icon48.png', expectedSize: 48 },
  { file: 'icon128.png', expectedSize: 128 }
];

// Note: Actual size validation would require image processing library
// For now, just check file exists
iconSizes.forEach(icon => {
  const iconPath = path.join(__dirname, '..', 'icons', icon.file);
  const stats = fs.statSync(iconPath);
  console.log(`✓ ${icon.file} (${(stats.size / 1024).toFixed(2)} KB)`);
});

// Build info
console.log('\n📦 Build Information:');
console.log('─────────────────────────────────────');
console.log(`Extension: AHGI QuickScreen`);
console.log(`Version: ${require('../manifest.json').version}`);
console.log(`Build Date: ${new Date().toISOString()}`);
console.log(`Node Version: ${process.version}`);
console.log('─────────────────────────────────────');

console.log('\n✅ Build successful!');
console.log('\n📝 Next steps:');
console.log('   1. Test extension: Load unpacked in chrome://extensions/');
console.log('   2. Create ZIP: Run `npm run zip` or `node scripts/zip.js`');
console.log('   3. Submit to Chrome Web Store');
console.log('\n🎉 Ready for distribution!\n');

