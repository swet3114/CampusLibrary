require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { google } = require('googleapis');

const app = express();
app.use(cors());

const auth = new google.auth.GoogleAuth({
  keyFile: process.env.GOOGLE_APPLICATION_CREDENTIALS,
  scopes: ['https://www.googleapis.com/auth/drive.readonly'],
});
const drive = google.drive({ version: 'v3', auth });

// Endpoint to list semester folders
app.get('/api/semesters', async (req, res) => {
  try {
    const result = await drive.files.list({
      q: `'${process.env.ROOT_FOLDER_ID}' in parents and mimeType='application/vnd.google-apps.folder' and trashed=false`,
      fields: 'files(id, name, modifiedTime)',
      orderBy: 'name',
    });
    res.json(result.data.files);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Endpoint to list files in a semester folder
app.get('/api/files', async (req, res) => {
  const { folderId } = req.query;
  if (!folderId) {
    return res.status(400).json({ error: 'Missing folderId query parameter' });
  }
  try {
    const result = await drive.files.list({
      q: `'${folderId}' in parents and trashed=false`,
      fields: 'files(id, name, mimeType, modifiedTime, webViewLink, webContentLink, iconLink, size)',
      orderBy: 'name',
    });
    res.json(result.data.files);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
