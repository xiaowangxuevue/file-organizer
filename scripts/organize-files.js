const fs = require('fs').promises;
const path = require('path');

async function organizeFiles(directory) {
  try {
    const files = await fs.readdir(directory);

    const fileMappings = {
      '.py': 'python',
      '.html': 'web',
      '.js': 'scripts',
      '.css': 'styles',
      '.txt': 'docs',
      '.md': 'docs',
      '.json': 'data',
      '.csv': 'data',
      '.jpg': 'images',
      '.jpeg': 'images',
      '.png': 'images',
      '.gif': 'images',
    };

    for (const file of files) {
      const filePath = path.join(directory, file);
      const stats = await fs.stat(filePath);

      if (stats.isFile()) {
        const ext = path.extname(file).toLowerCase();
        const destDirName = fileMappings[ext];

        if (destDirName) {
          const destPath = path.join(directory, destDirName);
          await fs.mkdir(destPath, { recursive: true });
          await fs.rename(filePath, path.join(destPath, file));
          console.log(`Moved ${file} to ${destDirName}/`);
        }
      }
    }
    console.log('✅ File organization complete.');
  } catch (error) {
    console.error('❌ Error organizing files:', error.message);
    process.exit(1);
  }
}

const targetDirectory = process.argv[2];
if (!targetDirectory) {
  console.error('❌ Please provide a directory path as an argument.');
  process.exit(1);
}

organizeFiles(path.resolve(targetDirectory));
