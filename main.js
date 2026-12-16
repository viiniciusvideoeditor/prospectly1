const { app, BrowserWindow, shell, Menu } = require('electron');
const path = require('path');
// Os dados ficam sempre em %APPDATA%\Prospectly (o mesmo lugar para a versão portátil e para a instalada).
// Assim, ao baixar uma versão nova, a pessoa não perde nada.
app.setName('Prospectly');
function createWindow() {
  const win = new BrowserWindow({
    width: 1360, height: 860, minWidth: 360, minHeight: 500,
    backgroundColor: '#030304', title: 'Prospectly ' + app.getVersion(),
    icon: path.join(__dirname, 'build', 'icon.png'),
    webPreferences: { contextIsolation: true }
  });
  Menu.setApplicationMenu(null);
  win.on('page-title-updated', (e) => e.preventDefault());
  win.setTitle('Prospectly ' + app.getVersion());
  win.loadFile(path.join(__dirname, 'app', 'index.html'));
  win.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: 'deny' }; });
}
const lock = app.requestSingleInstanceLock();
if (!lock) { app.quit(); } else {
  app.whenReady().then(createWindow);
  app.on('window-all-closed', () => app.quit());
}
