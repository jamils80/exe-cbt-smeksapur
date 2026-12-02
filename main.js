const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 900,
    minHeight: 650,
    title: 'CBT Exam Online - SMKN 1 Purwoasri',
    icon: path.join(__dirname, 'icon.ico'),
    autoHideMenuBar: true,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      devTools: false
    }
  });

  // Menghapus menu bar sepenuhnya (Alt tidak memunculkan menu)
  win.removeMenu();

  // Memuat halaman ujian CBT SMKN 1 Purwoasri
  win.loadURL('https://jamils80.github.io/cbt-smeksapur/');

  // Mencegah pembukaan jendela/tab baru di luar domain ujian
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('https://jamils80.github.io/cbt-smeksapur')) {
      win.loadURL(url);
    }
    return { action: 'deny' };
  });
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
