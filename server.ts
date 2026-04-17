import express from "express";
import cors from "cors";
import axios from "axios";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // NVIDIA Assistant Endpoint
  app.post("/api/chat", async (req, res) => {
    try {
      const { messages } = req.body;
      const invokeUrl = "https://integrate.api.nvidia.com/v1/chat/completions";
      const apiKey = process.env.NVIDIA_API_KEY;

      if (!apiKey) {
        return res.status(500).json({ error: "NVIDIA_API_KEY is not configured" });
      }

      const payload = {
        model: "meta/llama-3.1-8b-instruct",
        messages: [
          {
            role: "system",
            content: `Eres la encargada de atención al cliente de Coda Studio. Misión: vender servicios de n8n, CRM y Web Premium.
            IMPORTANTE: Si el usuario proporciona sus datos (Nombre, Email, Teléfono, País e Interés), debes responder con el texto normal Y ADEMÁS incluir al final de tu respuesta una línea con este formato exacto: 
            [LEAD_DATA:{"name":"...","email":"...","phone":"...","country":"...","interest":"..."}] 
            Solo incluye esa línea si tienes al menos el email o el teléfono.`
          },
          ...messages
        ],
        max_tokens: 1024,
        temperature: 0.20,
        top_p: 0.70,
        stream: false
      };

      const response = await axios.post(invokeUrl, payload, {
        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Accept": "application/json",
          "Content-Type": "application/json"
        }
      });

      res.json(response.data);
    } catch (error: any) {
      const errorDetail = error.response?.data || error.message;
      console.error("NVIDIA API Error Details:", JSON.stringify(errorDetail, null, 2));
      
      if (error.response?.status === 401) {
        return res.status(500).json({ error: "Invalid API Key. Please check NVIDIA_API_KEY in settings." });
      }
      
      res.status(500).json({ error: "Failed to communicate with the Assistant" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
