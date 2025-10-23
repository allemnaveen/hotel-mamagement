import express from 'express'; // needs esModuleInterop: true
import { join } from 'node:path';
import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// Load .env
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, '.env') });

const browserDistFolder = join(__dirname, '../browser');
const app = express();
const angularApp = new AngularNodeAppEngine();

// Parse JSON
app.use(express.json());

// Serve static files
app.use(
  express.static(browserDistFolder, { maxAge: '1y', index: false, redirect: false })
);

// Angular SSR handler
app.use((req: express.Request, res: express.Response, next: express.NextFunction) => {
  angularApp
    .handle(req)
    .then((response) => (response ? writeResponseToNodeResponse(response, res) : next()))
    .catch(next);
});

// Start server
if (isMainModule(import.meta.url) || process.env['pm_id']) {
  const port = process.env['PORT'] || 4000; // bracket notation
  app.listen(port, (error?: any) => {
    if (error) throw error;
    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}

// Request handler for CLI/Firebase
export const reqHandler = createNodeRequestHandler(app);
