const fs = require('fs');
const path = require('path');
const AdmZip = require('adm-zip');

const zipPath = path.join(process.cwd(), 'public', 'sg-5255a4b4-406b-41bc-bd05-ccf103217ba7-1747416406-main_2_.zip');
const extractPath = '/tmp/original_website';

try {
  console.log('Starting zip extraction...');
  console.log('Zip file path:', zipPath);
  console.log('Checking if zip file exists:', fs.existsSync(zipPath));
  
  // Create extraction directory
  if (!fs.existsSync(extractPath)) {
    fs.mkdirSync(extractPath, { recursive: true });
  }
  
  // Load and extract zip
  const zip = new AdmZip(zipPath);
  zip.extractAllTo(extractPath, true);
  
  console.log('Extraction completed successfully!');
  
  // List extracted contents
  function listDirectory(dir, prefix = '') {
    const items = fs.readdirSync(dir);
    items.forEach(item => {
      const itemPath = path.join(dir, item);
      const stats = fs.statSync(itemPath);
      if (stats.isDirectory()) {
        console.log(`${prefix}📁 ${item}/`);
        if (prefix.length < 20) { // Limit depth for readability
          listDirectory(itemPath, prefix + '  ');
        }
      } else {
        console.log(`${prefix}📄 ${item}`);
      }
    });
  }
  
  console.log('\nExtracted file structure:');
  listDirectory(extractPath);
  
} catch (error) {
  console.error('Error extracting zip file:', error.message);
}
