/*
  MIT License
  Copyright (c) 2025 Christian I. Cabrera
  Mindoro State University - Philippines
*/

import express from "express";
import { homePage } from "../controllers/homeController.js";
import { analyticsPage } from "../controllers/analyticsController.js";
import { settingsPage } from "../controllers/settingsController.js";
import { indexPage } from "../controllers/homepageController.js";
import { liveMonitoringPage } from "../controllers/liveController.js";
import { logsPage } from "../controllers/logsController.js";     // ✅ added
import { aboutPage } from "../controllers/aboutController.js";   // ✅ added
import { aiAnalyticsPage } from "../controllers/aiAnalyticsController.js"; // ✅ added AI Analytics

const router = express.Router();

// Root page (main home)
router.get("/", indexPage);

// Flood Logs (main dashboard)
router.get("/dashboard", homePage);

// Analytics page
router.get("/analytics", analyticsPage);

// AI Analytics page
router.get("/ai-analytics", aiAnalyticsPage); // ✅ added

// Settings page
router.get("/settings", settingsPage);

// Live Monitoring page
router.get("/live", liveMonitoringPage);

// Flood Logs page
router.get("/dashboard/logs", logsPage);           

// About page
router.get("/about", aboutPage);        

export default router;