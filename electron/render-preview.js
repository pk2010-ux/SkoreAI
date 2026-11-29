const { app, BrowserWindow } = require('electron');
const fs = require('fs');
const path = require('path');

app.whenReady().then(async () => {
  const win = new BrowserWindow({
    width: 1280,
    height: 640,
    useContentSize: true,
    frame: false,
    show: false,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    }
  });

  const htmlPath = path.join(__dirname, '../assets/social-preview.html');
  await win.loadFile(htmlPath);
  
  // Wait 2 seconds for Google Fonts & KaTeX to render completely
  await new Promise(r => setTimeout(r, 2000));
  
  const img = await win.webContents.capturePage({ x: 0, y: 0, width: 1280, height: 640 });
  const outPath = path.join(__dirname, '../assets/social-preview.png');
  fs.writeFileSync(outPath, img.toPNG());
  console.log('CAPTURED_SUCCESSFULLY');
  app.quit();
});
