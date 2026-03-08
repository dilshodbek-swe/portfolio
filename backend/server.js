// Entry point – kept at the package root so the existing deploy command
// (`node server.js` / `npm start`) keeps working.
import app from './src/app.js';
import { env } from './src/config/env.js';

app.listen(env.port, () => {
  console.log(`Server is running on port ${env.port}`);
});
