const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 900,
    minHeight: 650,
    title: 'CBT Exam - SMKN 1 Purwoasri',
    icon: path.join(__dirname, 'icon.ico'),
    autoHideMenuBar: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    }
  });

  win.removeMenu();
  win.loadFile(path.join(__dirname, 'switcher.html'));

  // Pintasan keyboard F2 untuk kembali ke layar pilih mode Online/Offline kapan saja
  win.webContents.on('before-input-event', (event, input) => {
    if (input.key === 'F2' && input.type === 'keyDown') {
      win.loadFile(path.join(__dirname, 'switcher.html'));
    }
  });

  // Izinkan navigasi di dalam GitHub Pages maupun seluruh alamat jaringan lokal (http://)
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (
      url.startsWith('https://jamils80.github.io/cbt-smeksapur') ||
      url.startsWith('http://')
    ) {
      win.loadURL(url);
    }
    return { action: 'deny' };
  });
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
