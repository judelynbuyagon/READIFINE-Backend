import app from './app.js';
import { env } from './config/env.js';

app.listen(env.port, () => {
  console.log(`READIFY backend running on https://readefine-self.vercel.app`);
});
