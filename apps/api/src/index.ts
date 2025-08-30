import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { loadEnv } from "./loaders/env.js";
import { connectMongo } from "./loaders/mongo.js";
import notesRouter from "./routes/notes.js";
import questionsRouter from "./routes/questions.js"; // ← ADD THIS

async function main() {
  const env = loadEnv();
  await connectMongo(env.MONGO_URI);

  const app = express();

  const origins = env.CORS_ORIGIN.split(",").map((s: string) => s.trim()).filter(Boolean);
  app.use(
    cors({
      origin: (origin, cb) => {
        if (!origin) return cb(null, true);
        if (origins.includes(origin)) return cb(null, true);
        return cb(new Error("CORS blocked"), false);
      },
      credentials: true,
    })
  );

  app.use(helmet());
  app.use(morgan("dev"));
  app.use(express.json({ limit: "1mb" }));

  app.get("/", (_req, res) => res.json({ message: "CollegeQuill API is running 🚀" }));

  app.use("/api/notes", notesRouter);
  app.use("/api/questions", questionsRouter); // ← ADD THIS

  app.use((_req, res) => res.status(404).json({ error: "Not found" }));

  app.listen(env.PORT, () => console.log(`✅ API listening on http://localhost:${env.PORT}`));
}

main().catch((err) => { console.error("Fatal startup error:", err); process.exit(1); });
