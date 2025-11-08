import { createServer } from 'vite';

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
