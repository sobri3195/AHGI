#!/usr/bin/env node

/**
 * AHGI QuickScreen - Zip Script
 * Create distributable ZIP file for Chrome Web Store
 */

const fs = require('fs');
const path = require('path');
const archiver = require('archiver');

const manifest = require('../manifest.json');
const version = manifest.version;
const outputFilename = `ahgi-quickscreen-v${version}.zip`;

console.log(`📦 Creating distribution package: ${outputFilename}\n`);

// Create output stream
const output = fs.createWriteStream(path.join(__dirname, '..', outputFilename));
const archive = archiver('zip', {
  zlib: { level: 9 } // Maximum compression
});

// Listen for events
output.on('close', () => {
  const sizeInMB = (archive.pointer() / 1024 / 1024).toFixed(2);
  console.log(`\n✅ Package created successfully!`);
  console.log(`📦 File: ${outputFilename}`);
  console.log(`📏 Size: ${sizeInMB} MB (${archive.pointer()} bytes)`);
  console.log(`\n🚀 Ready to upload to Chrome Web Store!`);
});

archive.on('warning', (err) => {
  if (err.code === 'ENOENT') {
    console.warn('⚠️  Warning:', err.message);
  } else {
    throw err;
  }
});

archive.on('error', (err) => {
  console.error('❌ Error creating package:', err.message);
  throw err;
});

// Pipe archive to output file
archive.pipe(output);

console.log('📁 Adding files to package...\n');

// Add files and directories
const filesToInclude = [
  'manifest.json',
  'popup/',
  'background/',
  'options/',
  'icons/'
];

filesToInclude.forEach(item => {
  const itemPath = path.join(__dirname, '..', item);
  
  if (fs.lstatSync(itemPath).isDirectory()) {
    archive.directory(itemPath, item);
    console.log(`✓ Added directory: ${item}`);
  } else {
    archive.file(itemPath, { name: item });
    console.log(`✓ Added file: ${item}`);
  }
});

// Exclude development files
console.log('\n🚫 Excluding development files:');
const excludePatterns = [
  'node_modules',
  '.git',
  '.gitignore',
  'package.json',
  'package-lock.json',
  'scripts',
  '*.md',
  '*.log',
  '.DS_Store',
  '*.zip'
];

excludePatterns.forEach(pattern => {
  console.log(`   - ${pattern}`);
});

// Finalize the archive
archive.finalize();

