import { createMyViteServer, helperFunction } from '@workspace/vite-lib';

async function main() {
  console.log(helperFunction());
  
  const server = await createMyViteServer();
  await server.listen();
  
  console.log('Vite server started!');
  console.log(`Visit http://localhost:${server.config.server.port}`);
}

main().catch(console.error);
