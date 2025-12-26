import Express from "express";
import cors from "cors";
const app = Express();

app.use(
  cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true,
  })
);

app.use(Express.json({ limit: "16kb" }));
app.use(Express.urlencoded({ limit: "16kb", extended: true }));




export { app };