// server/src/app.js
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import routes from "./routes.js";
import errorMiddleware from "./middlewares/error.middleware.js";

const app = express();

// Set CORS properly before other middlewares
// CLIENT_URL  = Vercel frontend URL (set in Render env vars for production)
// LOCAL_CLIENT = http://localhost:5173 (always allowed for local dev)
const allowedOrigins = [
    process.env.CLIENT_URL,          // e.g. https://academic-advisor.vercel.app
    process.env.LOCAL_CLIENT || "http://localhost:5173",
].filter(Boolean); // remove undefined if CLIENT_URL not set

app.use(cors({
    origin: (origin, callback) => {
        // Allow requests with no origin (curl, Postman, server-to-server)
        if (!origin) return callback(null, true);
        if (allowedOrigins.includes(origin)) return callback(null, true);
        return callback(new Error(`CORS: origin ${origin} not allowed`));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Limit each IP to 100 requests per `window` (here, per 15 minutes)
    standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
    legacyHeaders: false, // Disable the `X-RateLimit-*` headers
});

app.use(helmet());
app.use(limiter);

app.use("/api", routes);

app.use(errorMiddleware);

export default app;
