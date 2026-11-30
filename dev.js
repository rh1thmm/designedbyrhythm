const server = Bun.spawn(['bun', 'server.js'], {
  env: { ...process.env, PORT: '3001', PUBLIC_ORIGIN: 'http://localhost:5173' },
  stdout: 'inherit', stderr: 'inherit',
});
const vite = Bun.spawn(['bun', 'x', 'vite', ...process.argv.slice(2)], {
  stdout: 'inherit', stderr: 'inherit',
});
let stopping = false;
function stop() {
  if (stopping) return;
  stopping = true;
  server.kill();
  vite.kill();
}
process.on('SIGINT', stop);
process.on('SIGTERM', stop);
const code = await Promise.race([server.exited, vite.exited]);
stop();
await Promise.allSettled([server.exited, vite.exited]);
process.exit(code);
