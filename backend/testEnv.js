import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Explicit path to .env
dotenv.config({ path: path.join(__dirname, '.env') });

console.log('✅ Testing dotenv load...');
console.log('MONGO_URI =', process.env.MONGO_URI);
console.log('PORT =', process.env.PORT);
