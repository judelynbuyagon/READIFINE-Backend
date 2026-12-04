import app from './app.js';
import { env } from './config/env.js';

app.listen(env.port, () => {
  console.log(`READEFINE backend running on port ${env.port}`);
});
