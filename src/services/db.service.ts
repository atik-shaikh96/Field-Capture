import * as SQLite from "expo-sqlite";
import { CapturedPhoto } from "../types/CapturedPhoto";

const dbPromise = SQLite.openDatabaseAsync("inspections.db");

export const DBService = {
  async init() {
    const db = await dbPromise;
    await db.execAsync(`
      PRAGMA journal_mode = WAL;
      CREATE TABLE IF NOT EXISTS photos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        uri TEXT NOT NULL,
        label TEXT NOT NULL,
        capturedAt TEXT NOT NULL
      );
    `);
  },

  async save(uri: string, label: string, timestamp: string) {
    const db = await dbPromise;
    return await db.runAsync(
      "INSERT INTO photos (uri, label, capturedAt) VALUES (?, ?, ?)",
      [uri, label, timestamp],
    );
  },

  async getAll(): Promise<CapturedPhoto[]> {
    const db = await dbPromise;
    return await db.getAllAsync<CapturedPhoto>(
      "SELECT * FROM photos ORDER BY id DESC",
    );
  },

  async delete(id: number) {
    const db = await dbPromise;
    await db.runAsync("DELETE FROM photos WHERE id = ?", [id]);
  },
};
