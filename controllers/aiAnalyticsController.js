/*
  MIT License
  Copyright (c) 2025 Christian I. Cabrera
  Mindoro State University - Philippines
*/

import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const aiAnalyticsPage = (req, res) => {
    try {
        res.sendFile(path.join(__dirname, '../public/ai-analytics.html'));
    } catch (error) {
        console.error('Error serving AI Analytics page:', error);
        res.status(500).send('Error loading AI Analytics page');
    }
};