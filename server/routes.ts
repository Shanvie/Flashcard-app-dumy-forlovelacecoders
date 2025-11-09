import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { getAllFlashcards, getFlashcardById, fetchGA3Collection } from "./lib/paradisec";
import { SimpleCache } from "./lib/cache";
import type { FlashcardItem, CollectionMetadata } from "@shared/schema";

const flashcardsCache = new SimpleCache<FlashcardItem[]>(30);
const collectionCache = new SimpleCache<CollectionMetadata>(60);

export async function registerRoutes(app: Express): Promise<Server> {
  
  app.get("/api/collection/items", async (req, res) => {
    try {
      let flashcards = flashcardsCache.get("all-items");
      
      if (!flashcards) {
        flashcards = await getAllFlashcards();
        flashcardsCache.set("all-items", flashcards);
      }

      res.json(flashcards);
    } catch (error) {
      console.error("Error fetching flashcards:", error);
      res.status(500).json({ 
        error: "Failed to fetch flashcards from PARADISEC API",
        message: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  app.get("/api/collection/item/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const cacheKey = `item-${id}`;
      
      let flashcard = flashcardsCache.get(cacheKey);
      
      if (!flashcard) {
        flashcard = await getFlashcardById(id);
        if (flashcard) {
          flashcardsCache.set(cacheKey, [flashcard]);
        }
      }

      if (!flashcard) {
        return res.status(404).json({ error: "Flashcard not found" });
      }

      res.json(Array.isArray(flashcard) ? flashcard[0] : flashcard);
    } catch (error) {
      console.error(`Error fetching flashcard ${req.params.id}:`, error);
      res.status(500).json({ 
        error: "Failed to fetch flashcard",
        message: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  app.get("/api/collection/metadata", async (req, res) => {
    try {
      let metadata = collectionCache.get("ga3-metadata");
      
      if (!metadata) {
        metadata = await fetchGA3Collection();
        if (metadata) {
          collectionCache.set("ga3-metadata", metadata);
        }
      }

      res.json(metadata);
    } catch (error) {
      console.error("Error fetching collection metadata:", error);
      res.status(500).json({ 
        error: "Failed to fetch collection metadata",
        message: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  app.post("/api/cache/clear", (req, res) => {
    flashcardsCache.clear();
    collectionCache.clear();
    res.json({ message: "Cache cleared successfully" });
  });

  const httpServer = createServer(app);

  return httpServer;
}
