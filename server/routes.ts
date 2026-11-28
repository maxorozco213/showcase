import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get("/api/apps", async (_req, res) => {
    const apps = await storage.getApps();
    res.json(apps);
  });

  app.get("/api/apps/:id", async (req, res) => {
    const app_item = await storage.getApp(req.params.id);
    if (!app_item) {
      return res.status(404).json({ message: "App not found" });
    }
    res.json(app_item);
  });

  return httpServer;
}
