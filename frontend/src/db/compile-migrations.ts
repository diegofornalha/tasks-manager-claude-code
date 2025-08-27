#!/usr/bin/env node

import { promises as fs } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function compileMigrations() {
  const migrationsDir = path.join(__dirname, 'future/migrations');
  const outputFile = path.join(__dirname, 'future/migrations.json');

  try {
    const files = await fs.readdir(migrationsDir);
    const sqlFiles = files.filter(f => f.endsWith('.sql'));
    
    const migrations: Record<string, string> = {};
    
    for (const file of sqlFiles) {
      const content = await fs.readFile(path.join(migrationsDir, file), 'utf-8');
      migrations[file] = content;
    }
    
    await fs.writeFile(outputFile, JSON.stringify(migrations, null, 2));
    console.log(`✓ Compiled ${sqlFiles.length} migrations to migrations.json`);
  } catch (error) {
    console.error('Error compiling migrations:', error);
    process.exit(1);
  }
}

compileMigrations();