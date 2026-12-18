import express from "express";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const MODEL_NAME = "gemini-4-hydrogen";

function getConfiguredApiKey(): string | null {
  const key = process.env.GEMINI_API_KEY?.trim();
  if (!key || key === "MY_GEMINI_API_KEY") {
    return null;
  }
  return key;
}

function createAiClient(): GoogleGenAI | null {
  const apiKey = getConfiguredApiKey();
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { "User-Agent": "aistudio-build" } },
  });
}

const ANALYSIS_SCHEMA = {
  type: "object",
  properties: {
    objectName: {
      type: "string",
      description: "Specific name of the primary unused household object visible in the photo.",
    },
    material: {
      type: "string",
      description: "Primary material composition (e.g., Clear PET Plastic, Cotton Denim, Amber Soda-Lime Glass).",
    },
    conditionSummary: {
      type: "string",
      description: "Brief 1-sentence observation of the item's visual condition and reuse potential.",
    },
    estimatedWeightKg: {
      type: "number",
      description: "Estimated mass of the object in kilograms (e.g., 0.04 for a bottle, 0.65 for jeans).",
    },
    ideas: {
      type: "array",
      minItems: 3,
      items: {
        type: "object",
        properties: {
          id: { type: "string" },
          title: {
            type: "string",
            description: "Concise, appealing project name specific to this exact object.",
          },
          tagline: {
            type: "string",
            description: "One-sentence description of what the transformed object becomes.",
          },
          difficulty: {
            type: "string",
            enum: ["Easy", "Medium", "Challenging"],
          },
          estimatedTime: {
            type: "string",
            description: "Realistic DIY duration (e.g., '35 mins', '1.5 hours').",
          },
          requiredMaterials: {
            type: "array",
            items: { type: "string" },
          },
          steps: {
            type: "array",
            items: {
              type: "object",
              properties: {
                title: { type: "string" },
                detail: { type: "string" },
              },
              required: ["title", "detail"],
            },
          },
          safetyPrecautions: {
            type: "array",
            items: { type: "string" },
          },
          environmentalBenefit: {
            type: "string",
            description: "Concrete sustainability benefit explaining why repurposing this item helps.",
          },
          estimatedWasteSavedKg: {
            type: "number",
            description: "Approximate estimated waste kept out of landfill in kg.",
          },
        },
        required: [
          "id",
          "title",
          "tagline",
          "difficulty",
          "estimatedTime",
          "requiredMaterials",
          "steps",
          "safetyPrecautions",
          "environmentalBenefit",
          "estimatedWasteSavedKg",
        ],
      },
    },
  },
  required: ["objectName", "material", "conditionSummary", "estimatedWeightKg", "ideas"],
};

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "15mb" }));

  app.get("/api/health", (_req, res) => {
    res.json({
      ok: true,
      aiConfigured: Boolean(getConfiguredApiKey()),
    });
  });

  app.post("/api/analyze-item", async (req, res) => {
    const ai = createAiClient();
    if (!ai) {
      res.status(503).json({
        error: "AI_NOT_CONFIGURED",
        message:
          "Gemini API key is not configured yet. Add GEMINI_API_KEY in Settings > Secrets to enable live vision analysis.",
      });
      return;
    }

    const body = req.body as {
      imageBase64?: unknown;
      mimeType?: unknown;
      itemNotes?: unknown;
    };

    if (typeof body?.imageBase64 !== "string" || body.imageBase64.trim().length < 20) {
      res.status(400).json({ error: "INVALID_IMAGE", message: "Please upload a valid image file." });
      return;
    }

    const rawMime = typeof body.mimeType === "string" ? body.mimeType.trim().toLowerCase() : "image/jpeg";
    const allowedMimes = ["image/jpeg", "image/jpg", "image/png", "image/webp", "image/gif"];
    const mimeType = rawMime === "image/jpg" ? "image/jpeg" : rawMime;
    if (!allowedMimes.includes(rawMime)) {
      res.status(400).json({ error: "UNSUPPORTED_FORMAT", message: "Please upload a JPEG, PNG, WEBP, or GIF image." });
      return;
    }

    const cleanBase64 = body.imageBase64.replace(/^data:image\/[a-zA-Z0-9+.-]+;base64,/, "").trim();
    const userNotes = typeof body.itemNotes === "string" ? body.itemNotes.trim().slice(0, 300) : "";

    const systemInstruction =
      "You are ReLife AI's lead circular product designer and materials specialist. " +
      "Carefully inspect the uploaded photo to identify the exact everyday object and its material. " +
      "Generate at least 3 genuinely distinct, practical, aesthetically elevated DIY transformation ideas tailored specifically to what is visible in the image (size, shape, material, condition). " +
      "Vary difficulty across Easy, Medium, and Challenging when appropriate. Include concrete step-by-step instructions, specific tools/materials, realistic safety precautions (e.g., edge sanding, ventilation, eye protection), and an honest, educational environmental benefit note.";

    const userPrompt = userNotes
      ? `Identify the object in this image and propose 3 creative, practical upcycling projects tailored to it. User context: "${userNotes}".`
      : "Identify the object in this image and propose 3 creative, practical upcycling projects tailored specifically to its shape, size, and material.";

    try {
      const interaction = await ai.interactions.create({
        model: MODEL_NAME,
        input: [
          {
            type: "image",
            mime_type: mimeType,
            data: cleanBase64,
          },
          {
            type: "text",
            text: userPrompt,
          },
        ],
        system_instruction: systemInstruction,
        response_format: {
          type: "text",
          mime_type: "application/json",
          schema: ANALYSIS_SCHEMA,
        },
        store: false,
      });

      const rawJson = interaction.output_text?.trim();
      if (!rawJson) {
        res.status(502).json({
          error: "EMPTY_AI_RESPONSE",
          message: "The AI analysis returned an empty response. Please try another photo.",
        });
        return;
      }

      const parsed = JSON.parse(rawJson);
      res.json({ result: parsed });
    } catch (err: unknown) {
      const errorObj = err as { status?: number; message?: string };
      const status = typeof errorObj?.status === "number" ? errorObj.status : 500;
      const msg = errorObj?.message || "Failed to analyze the image.";
      console.error("[/api/analyze-item] Gemini error:", msg);

      if (status === 400 || status === 403) {
        res.status(status).json({
          error: "API_KEY_ERROR",
          message: "Unable to authenticate with Gemini API. Please verify GEMINI_API_KEY in Settings > Secrets.",
        });
        return;
      }
      if (status === 429) {
        res.status(429).json({
          error: "RATE_LIMITED",
          message: "Gemini API quota is currently busy. Please wait a moment and try again.",
        });
        return;
      }
      res.status(500).json({
        error: "ANALYSIS_FAILED",
        message: "Could not complete image analysis right now. Please try again.",
      });
    }
  });

  app.post("/api/chat", async (req, res) => {
    const ai = createAiClient();
    if (!ai) {
      res.status(503).json({
        error: "AI_NOT_CONFIGURED",
        message:
          "Gemini API key is not configured yet. Add GEMINI_API_KEY in Settings > Secrets to chat with ReLife Buddy.",
      });
      return;
    }

    const body = req.body as {
      message?: unknown;
      history?: unknown;
      contextItem?: unknown;
    };

    const userMessage = typeof body?.message === "string" ? body.message.trim() : "";
    if (!userMessage || userMessage.length > 2000) {
      res.status(400).json({ error: "INVALID_MESSAGE", message: "Message must be between 1 and 2000 characters." });
      return;
    }

    const historyItems = Array.isArray(body?.history)
      ? body.history
          .filter(
            (item): item is { role: "user" | "assistant"; text: string } =>
              Boolean(item) &&
              typeof item === "object" &&
              (item.role === "user" || item.role === "assistant") &&
              typeof item.text === "string" &&
              item.text.trim().length > 0
          )
          .slice(-10)
      : [];

    const contextItem = typeof body?.contextItem === "string" ? body.contextItem.trim().slice(0, 120) : "";

    const systemInstruction =
      "You are ReLife Buddy, a warm, knowledgeable, practical sustainability and DIY upcycling companion for ReLife AI. " +
      "You help users with creative reuse ideas, safe material handling (plastics, glass, textiles, cardboard, wood, electronics), DIY tool substitutions, recycling rules, and eco-friendly craft techniques. " +
      "Keep answers concise, structured, encouraging, and directly actionable. Include safety tips whenever cutting, heating, drilling, or adhesives are involved. " +
      (contextItem ? `The user recently inspected: ${contextItem}. Reference it naturally if relevant.` : "");

    const conversationTranscript =
      historyItems.length > 0
        ? historyItems
            .map((h) => `${h.role === "user" ? "User" : "ReLife Buddy"}: ${h.text}`)
            .join("\n\n") + `\n\nUser: ${userMessage}`
        : userMessage;

    res.setHeader("Content-Type", "text/event-stream; charset=utf-8");
    res.setHeader("Cache-Control", "no-cache, no-transform");
    res.setHeader("Connection", "keep-alive");

    try {
      const stream = await ai.interactions.create({
        model: MODEL_NAME,
        input: conversationTranscript,
        system_instruction: systemInstruction,
        stream: true,
        store: false,
      });

      for await (const event of stream) {
        if (event.event_type === "step.delta" && event.delta?.type === "text" && event.delta.text) {
          res.write(`data: ${JSON.stringify({ delta: event.delta.text })}\n\n`);
        }
      }
      res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
      res.end();
    } catch (err: unknown) {
      const errorObj = err as { message?: string };
      console.error("[/api/chat] Gemini stream error:", errorObj?.message || err);
      res.write(
        `data: ${JSON.stringify({
          error: "ReLife Buddy could not respond right now. Please check your connection or API secret.",
        })}\n\n`
      );
      res.end();
    }
  });

  const isProd = process.env.NODE_ENV === "production";
  if (!isProd) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get("*", (_req, res) => {
        res.sendFile(path.join(distDir, "index.html"));
      });
    }
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`ReLife AI server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
