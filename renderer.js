const { dialog, getCurrentWindow } = require('@electron/remote');
const fs = require('fs');

const txtDocument = document.getElementById('txtDocument');
let currentFile = "";

document.getElementById('btnNew').addEventListener('click', () => {
    txtDocument.value = '';
    currentFile = '';
});

document.getElementById('btnOpen').addEventListener('click', async () => {
    const { canceled, filePaths } = await dialog.showOpenDialog({ properties: ['openFile'] });
    if (!canceled) {
        currentFile = filePaths[0];
        txtDocument.value = fs.readFileSync(currentFile, 'utf-8');
    }
});

document.getElementById('btnSave').addEventListener('click', async () => {
    if (!currentFile) {
        const { canceled, filePath } = await dialog.showSaveDialog({
            filters: [{ name: 'Text Files', extensions: ['txt'] }]
        });
        if (canceled) return;
        currentFile = filePath;
    }
    fs.writeFileSync(currentFile, txtDocument.value, 'utf-8');
});

document.getElementById('btnExit').addEventListener('click', () => {
    getCurrentWindow().close();
});