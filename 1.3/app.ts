import express from "express";

import filmRouter from "./routes/films";
import { requestCounterMiddleware } from "./utils/counter";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use((req, res, next) => {
  if (req.method === "GET") {
    espacer(3);
    requestCounterMiddleware(req, res, next);
  }
  next();
});

app.use("/films", filmRouter);

function espacer(n: number): void {
  for (let i = 0; i < n; i++) {
    console.log("");
  }
}

export default app;
