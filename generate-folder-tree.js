#!/usr/bin/env node

/**
 * Folder Structure Tree Generator
 * Generates a complete folder structure tree similar to the one created for this project
 * 
 * Usage: node generate-folder-tree.js [output-file]
 * Example: node generate-folder-tree.js FOLDER_STRUCTURE.txt
 */

const fs = require('fs');
const path = require('path');

// Configuration
const CONFIG = {
  projectName: "A Healthier You Counseling Center",
  outputFile: process.argv[2] || 'FOLDER_STRUCTURE.txt',
  excludeDirs: ['.git', '.next', 'node_modules'],
  excludeFiles: ['.DS_Store', 'Thumbs.db', '.env', '.env.local'],
  maxDepth: 10
};

// Icons for different file types
const ICONS = {
  folder: '📁',
  file: '📄',
  typescript: '📄',
  javascript: '📄',
  css: '📄',
  html: '📄',
  json: '📄',
  md: '📄',
  image: '📄',
  other: '📄'
};

// Tree drawing characters
const TREE_CHARS = {
  branch: '├── ',
  lastBranch: '└── ',
  pipe: '│   ',
  space: '    '
};

class FolderTreeGenerator {
  constructor() {
    this.fileCount = 0;
    this.folderCount = 0;
    this.structure = [];
  }

  /**
   * Get file icon based on extension
   */
  getFileIcon(fileName) {
    const ext = path.extname(fileName).toLowerCase();
    switch (ext) {
      case '.ts':
      case '.tsx':
        return ICONS.typescript;
      case '.js':
      case '.jsx':
        return ICONS.javascript;
      case '.css':
      case '.scss':
      case '.sass':
        return ICONS.css;
      case '.html':
      case '.htm':
        return ICONS.html;
      case '.json':
        return ICONS.json;
      case '.md':
      case '.markdown':
        return ICONS.md;
      case '.png':
      case '.jpg':
      case '.jpeg':
      case '.gif':
      case '.svg':
      case '.webp':
        return ICONS.image;
      default:
        return ICONS.file;
    }
  }

  /**
   * Check if file/folder should be excluded
   */
  shouldExclude(name, isDirectory) {
    if (isDirectory) {
      return CONFIG.excludeDirs.includes(name);
    }
    return CONFIG.excludeFiles.includes(name) || name.startsWith('.');
  }

  /**
   * Get file size info
   */
  getFileInfo(filePath) {
    try {
      const stats = fs.statSync(filePath);
      if (stats.isFile()) {
        const content = fs.readFileSync(filePath, 'utf8');
        const lines = content.split('\n').length;
        return ` (${lines} lines)`;
      }
    } catch (error) {
      // Ignore errors for binary files or permission issues
    }
    return '';
  }

  /**
   * Recursively scan directory and build tree structure
   */
  scanDirectory(dirPath, prefix = '', depth = 0) {
    if (depth > CONFIG.maxDepth) return [];

    try {
      const items = fs.readdirSync(dirPath);
      const filteredItems = items.filter(item => {
        const itemPath = path.join(dirPath, item);
        const isDirectory = fs.statSync(itemPath).isDirectory();
        return !this.shouldExclude(item, isDirectory);
      });

      // Sort items: directories first, then files
      filteredItems.sort((a, b) => {
        const aPath = path.join(dirPath, a);
        const bPath = path.join(dirPath, b);
        const aIsDir = fs.statSync(aPath).isDirectory();
        const bIsDir = fs.statSync(bPath).isDirectory();

        if (aIsDir && !bIsDir) return -1;
        if (!aIsDir && bIsDir) return 1;
        return a.localeCompare(b);
      });

      const result = [];

      filteredItems.forEach((item, index) => {
        const itemPath = path.join(dirPath, item);
        const isLast = index === filteredItems.length - 1;
        const isDirectory = fs.statSync(itemPath).isDirectory();

        const currentPrefix = prefix + (isLast ? TREE_CHARS.lastBranch : TREE_CHARS.branch);
        const nextPrefix = prefix + (isLast ? TREE_CHARS.space : TREE_CHARS.pipe);

        if (isDirectory) {
          this.folderCount++;
          result.push(`${currentPrefix}${ICONS.folder} ${item}`);
          
          // Recursively scan subdirectory
          const subItems = this.scanDirectory(itemPath, nextPrefix, depth + 1);
          result.push(...subItems);
        } else {
          this.fileCount++;
          const icon = this.getFileIcon(item);
          const fileInfo = this.getFileInfo(itemPath);
          result.push(`${currentPrefix}${icon} ${item}${fileInfo}`);
        }
      });

      return result;
    } catch (error) {
      console.error(`Error scanning directory ${dirPath}:`, error.message);
      return [];
    }
  }

  /**
   * Generate the complete folder structure
   */
  generateStructure(rootPath = '.') {
    console.log('🔍 Scanning project structure...');
    
    const header = [
      `${CONFIG.projectName} - Complete Project Structure`,
      '================================================================',
      '',
      `${ICONS.folder} Project Root`
    ];

    const tree = this.scanDirectory(rootPath);
    
    const summary = [
      '',
      '================================================================',
      'SUMMARY:',
      `- Total Files: ${this.fileCount}`,
      `- Total Folders: ${this.folderCount}`,
      `- Generated: ${new Date().toISOString()}`,
      '================================================================'
    ];

    this.structure = [...header, ...tree, ...summary];
    return this.structure;
  }

  /**
   * Write structure to file
   */
  writeToFile(outputPath) {
    try {
      const content = this.structure.join('\n');
      fs.writeFileSync(outputPath, content, 'utf8');
      console.log(`✅ Folder structure written to: ${outputPath}`);
      console.log(`📊 Summary: ${this.fileCount} files, ${this.folderCount} folders`);
    } catch (error) {
      console.error('❌ Error writing file:', error.message);
    }
  }

  /**
   * Print structure to console
   */
  printToConsole() {
    this.structure.forEach(line => console.log(line));
  }
}

// Main execution
function main() {
  const generator = new FolderTreeGenerator();
  
  // Check if we're in a valid project directory
  if (!fs.existsSync('package.json')) {
    console.warn('⚠️  Warning: No package.json found. Make sure you\'re in the project root directory.');
  }

  // Generate the structure
  generator.generateStructure();

  // Output the result
  if (CONFIG.outputFile) {
    generator.writeToFile(CONFIG.outputFile);
  } else {
    generator.printToConsole();
  }
}

// Run the script
if (require.main === module) {
  main();
}

module.exports = FolderTreeGenerator;