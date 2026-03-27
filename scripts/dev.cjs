const { spawn } = require('child_process');

// Start Vite dev server
const vite = spawn('npx', ['vite'], {
  stdio: 'inherit',
  shell: true
});

// Wait a bit for Vite to start, then start Electron
setTimeout(() => {
  const electron = spawn('npx', ['electron', '.', '--no-sandbox'], {
    stdio: 'inherit',
    shell: true,
    env: {
      ...process.env,
      NODE_ENV: 'development',
      VITE_DEV_SERVER_URL: 'http://localhost:5173'
    }
  });

  electron.on('close', () => {
    vite.kill();
    process.exit();
  });
}, 3000);

vite.on('close', () => {
  process.exit();
});
