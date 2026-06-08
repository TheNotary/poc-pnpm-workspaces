import { createServer } from 'vite';
import { hello } from './hello.js';

export async function createMyViteServer() {
  const server = await createServer({
    server: {
      port: 3000
    }
  });
  
  return server;
}

export function helperFunction() {
  return 'Hello from vite-lib!';
}

export { hello };
